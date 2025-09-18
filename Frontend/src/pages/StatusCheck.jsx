import React, { useState } from "react";
import client from "../api/client";

export default function StatusCheck() {
  const [customId, setCustomId] = useState("");
  const [result, setResult] = useState(null);

  const check = async () => {
    if (!customId) return;
    try {
      const res = await client.get(`/transactions/status/${encodeURIComponent(customId)}`);
      setResult(res.data);
    } catch(err) {
      console.error(err);
      alert('Error fetching status');
    }
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold mb-4">Check Transaction Status</h1>
      <div className="flex gap-2 mb-4">
        <input className="px-3 py-2 border rounded flex-1" placeholder="custom_order_id" value={customId} onChange={e=>setCustomId(e.target.value)} />
        <button className="px-3 py-2 bg-green-600 text-white rounded" onClick={check}>Check</button>
      </div>

      {result && (
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <pre className="whitespace-pre-wrap text-sm">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
