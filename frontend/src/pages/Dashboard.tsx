import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FilePlus2, FileText } from 'lucide-react';
import { api, Row } from '../api';
import QuotationTable from '../components/QuotationTable';
import { Loading } from '../lib/ui';

export default function Dashboard() {
  const [data, setData] = useState<{ total: number; rows: Row[] } | null>(null); const [err, setErr] = useState('');
  const load = useCallback(() => { api.list('', 8).then(setData).catch((e) => setErr(e.message)); }, []);
  useEffect(load, [load]);
  return (<>
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5"><div><h1 className="text-2xl font-bold text-primary">Dashboard</h1><p className="text-sm text-muted">Create a quotation, review recent ones.</p></div>
      <Link to="/new" className="btn btn-accent !py-2.5"><FilePlus2 size={18} />Create New Quotation</Link></div>
    {err ? <div className="card p-4 border-red-200 bg-red-50 text-red-800 text-sm">{err}</div> : !data ? <Loading /> : (<>
      <div className="card p-5 mb-5 inline-flex items-center gap-4"><span className="bg-gold/60 text-primary rounded-lg p-3"><FileText size={22} /></span><div><div className="text-xs font-semibold uppercase tracking-wide text-muted">Total quotations</div><div className="text-3xl font-bold text-primary">{data.total}</div></div></div>
      <div className="card overflow-hidden"><div className="flex justify-between items-center p-4 pb-2"><h2 className="font-semibold text-primary">Recent quotations</h2><Link to="/quotations" className="text-sm text-secondary hover:underline">View all</Link></div>
        <QuotationTable rows={data.rows} onChanged={load} /></div></>)}
  </>);
}
