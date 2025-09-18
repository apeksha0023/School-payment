import React, { useEffect, useState, useMemo } from "react";
import client from "../api/client";
import { useSearchParams, useNavigate } from "react-router-dom";
import FiltersBar from "../components/FiltersBar";
import Pagination from "../components/Pagination";
import dayjs from "dayjs";

function useUrlFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const get = (key, defaultVal='') => searchParams.get(key) ?? defaultVal;
  const set = (obj) => {
    const sp = new URLSearchParams();
    Object.entries(obj).forEach(([k, v]) => {
      if (v === undefined || v === null || v === '') return;
      if (Array.isArray(v)) v.forEach(x => sp.append(k, x));
      else sp.set(k, v);
    });
    setSearchParams(sp);
  };
  return { searchParams, get, set, raw: Object.fromEntries(searchParams) };
}

export default function TransactionsPage() {
  const { get, set, raw } = useUrlFilters();
  const [filters, setFilters] = useState(() => {
    const init = {
      q: get('q',''),
      status: raw.status ? (Array.isArray(raw.status) ? raw.status : [raw.status]) : [],
      schoolIds: raw.schoolIds ? (Array.isArray(raw.schoolIds) ? raw.schoolIds : [raw.schoolIds]) : [],
      from: get('from',''),
      to: get('to',''),
      page: Number(get('page',1)),
      limit: Number(get('limit',20)),
      sort: get('sort','payment_time'),
      order: get('order','desc'),
    };
    return init;
  });

  const [transactions, setTransactions] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const schools = useMemo(() => [...new Set(transactions.map(t => t.school_id))], [transactions]);

  useEffect(() => {
    // persist filters into URL when filters change
    set({
      q: filters.q,
      status: filters.status,
      schoolIds: filters.schoolIds,
      from: filters.from,
      to: filters.to,
      page: filters.page,
      limit: filters.limit,
      sort: filters.sort,
      order: filters.order
    });
    // eslint-disable-next-line
  }, [filters.page, filters.limit, filters.status, filters.schoolIds, filters.q, filters.from, filters.to, filters.sort, filters.order]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Backend currently supports /transactions with pagination/sorting params.
        // We'll send our filters as query params; backend must interpret them or you can implement a filter mapping.
        const params = {
          page: filters.page,
          limit: filters.limit,
          sort: filters.sort,
          order: filters.order
        };
        // For demo, we pass q/status/school/from/to as raw params; backend should support them
        if (filters.q) params.q = filters.q;
        if (filters.status?.length) params.status = filters.status;
        if (filters.schoolIds?.length) params.schoolIds = filters.schoolIds;
        if (filters.from) params.from = filters.from;
        if (filters.to) params.to = filters.to;

        const res = await client.get('/transactions', { params });
        // if backend returns paginated shape, adjust accordingly
        setTransactions(res.data || []);
        // If backend includes total count, setTotal(res.data.total)
        setTotal((res.data && res.data.length) ? 1000 : 1000); // fallback demo
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [filters]);

  const onSort = (field) => {
    setFilters(prev => ({ ...prev, sort: field, order: prev.order === 'asc' ? 'desc' : 'asc' }));
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Transactions</h1>

      <FiltersBar filters={filters} setFilters={setFilters} schools={schools} />

      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded shadow">
        <table className="min-w-full">
          <thead className="text-left">
            <tr className="bg-gray-100 dark:bg-gray-700">
              <th className="p-3">collect_id</th>
              <th className="p-3">school_id</th>
              <th className="p-3">gateway</th>
              <th className="p-3 cursor-pointer" onClick={()=>onSort('order_amount')}>order_amount</th>
              <th className="p-3 cursor-pointer" onClick={()=>onSort('transaction_amount')}>transaction_amount</th>
              <th className="p-3">status</th>
              <th className="p-3">custom_order_id</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="p-6 text-center">Loading...</td></tr>
            ) : transactions.length === 0 ? (
              <tr><td colSpan={7} className="p-6 text-center">No transactions found</td></tr>
            ) : transactions.map((t) => (
              <tr key={t.collect_id || t.custom_order_id || Math.random()} className="border-b table-row-hover">
                <td className="p-3 text-sm">{t.collect_id}</td>
                <td className="p-3 text-sm">{t.school_id}</td>
                <td className="p-3 text-sm">{t.gateway}</td>
                <td className="p-3 text-sm">{t.order_amount}</td>
                <td className="p-3 text-sm">{t.transaction_amount}</td>
                <td className="p-3 text-sm">{t.status}</td>
                <td className="p-3 text-sm">{t.custom_order_id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex justify-between items-center">
        <Pagination page={filters.page} limit={filters.limit} total={total} onChange={(p) => setFilters(prev => ({ ...prev, page: p }))} />
        <div className="text-sm">Showing {transactions.length} results</div>
      </div>
    </div>
  );
}
