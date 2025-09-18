import React, { useState } from "react";
import client from "../api/client";

export default function SchoolTransactions() {
  const [schoolId, setSchoolId] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetch = async () => {
    if (!schoolId) return alert("Enter school id");
    setLoading(true);
    try {
      const res = await client.get(`/transactions/school/${encodeURIComponent(schoolId)}`);
      setRows(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Error fetching");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Transactions by School</h1>
      <div className="flex gap-2 mb-4">
        <input className="px-3 py-2 border rounded" placeholder="school_id" value={schoolId} onChange={e=>setSchoolId(e.target.value)} />
        <button onClick={fetch} className="px-3 py-2 bg-blue-600 text-white rounded">Fetch</button>
      </div>

      <div className="overflow-auto bg-white dark:bg-gray-800 rounded shadow">
        <table className="min-w-full">
          <thead><tr className="bg-gray-100 dark:bg-gray-700"><th className="p-3">collect_id</th><th>gateway</th><th>order_amount</th><th>status</th></tr></thead>
          <tbody>
            {loading ? <tr><td>Loading...</td></tr> : rows.map(r => (
              <tr key={r.collect_id} className="border-b">
                <td className="p-3">{r.collect_id}</td>
                <td className="p-3">{r.gateway}</td>
                <td className="p-3">{r.order_amount}</td>
                <td className="p-3">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
