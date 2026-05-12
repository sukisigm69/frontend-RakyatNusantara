import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import api from "../api/axios"
import StatusBadge from "../components/StatusBadge"
import { Plus, Search, FileText } from "lucide-react"

export default function Dashboard() {
  const [laporan, setLaporan] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get("/laporan").then(res => {
      setLaporan(res.data)
    }).finally(() => setLoading(false))
  }, [])

  const filtered = laporan.filter(l =>
    l.title?.toLowerCase().includes(search.toLowerCase()) ||
    l.username?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Dashboard Laporan</h1>
          <p className="text-slate-400 text-sm mt-1">{laporan.length} laporan masuk</p>
        </div>
        <Link
          to="/laporan/buat"
          className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition"
        >
          <Plus size={16} /> Buat Laporan
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Cari laporan atau pelapor..."
          className="w-full bg-surface border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="text-center text-slate-400 py-20">Memuat laporan...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center text-slate-400 py-20">
          <FileText size={40} className="mx-auto mb-3 opacity-30" />
          <p>Belum ada laporan</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(l => (
            <Link
              key={l.id}
              to={`/laporan/${l.id}`}
              className="block bg-surface border border-slate-700 hover:border-slate-500 rounded-xl p-5 transition group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <StatusBadge status={l.status} />
                    {l.name && (
                      <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">
                        {l.name}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-white group-hover:text-primary transition truncate">
                    {l.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-1 line-clamp-2">{l.description}</p>
                </div>
                {l.image && (
                  <img
                    src={`http://localhost:5000/uploads/${l.image}`}
                    alt=""
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                )}
              </div>
              <p className="text-xs text-slate-500 mt-3">Oleh: {l.username}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
