import React from "react";
import dayjs from "dayjs";

export default function FiltersBar({ filters, setFilters, schools }) {
  const onChange = (k, v) => setFilters(prev => ({ ...prev, [k]: v }));

  return (
    <div className="flex flex-wrap gap-3 items-end mb-4">
      <div>
        <label className="block text-xs">Search</label>
        <input value={filters.q||""} onChange={e => onChange('q', e.target.value)} placeholder="search collect_id or gateway" className="px-2 py-1 rounded border" />
      </div>

      <div>
        <label className="block text-xs">Status</label>
        <select multiple value={filters.status||[]} onChange={(e) => {
          const arr = Array.from(e.target.selectedOptions).map(o => o.value);
          onChange('status', arr);
        }} className="px-2 py-1 rounded border h-24">
          <option value="success">Success</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      <div>
        <label className="block text-xs">School</label>
        <select multiple value={filters.schoolIds||[]} onChange={(e) => {
          const arr = Array.from(e.target.selectedOptions).map(o => o.value);
          onChange('schoolIds', arr);
        }} className="px-2 py-1 rounded border h-24">
          {schools.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-xs">From</label>
        <input type="date" value={filters.from||""} onChange={e => onChange('from', e.target.value)} className="px-2 py-1 rounded border" />
      </div>
      <div>
        <label className="block text-xs">To</label>
        <input type="date" value={filters.to||""} onChange={e => onChange('to', e.target.value)} className="px-2 py-1 rounded border" />
      </div>

      <div>
        <button onClick={() => setFilters({})} className="px-3 py-1 bg-red-400 text-white rounded">Reset</button>
      </div>
    </div>
  );
}
