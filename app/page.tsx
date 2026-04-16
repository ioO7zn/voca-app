"use client";
import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [keyword, setKeyword] = useState("");
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    if (!keyword.trim()) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `/api/search?q=${encodeURIComponent(keyword)}`,
      );
      // API Route側で res.data.data ではなく res.data を返すようにしている場合はこちら
      setSongs(res.data);
      console.log("検索結果:", res.data);
    } catch (err) {
      console.error(err);
      alert("検索に失敗しました。");
    } finally {
      setLoading(false);
    }
  };

  const getThumbUrl = (contentId: string) => {
    return `/api/thumb?id=${contentId}`;
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <h1 className="text-3xl font-black italic tracking-tighter text-pink-500">
            VOCALOID SEARCH
          </h1>
          <div className="flex w-full md:w-auto gap-2">
            <input
              type="text"
              className="flex-1 md:w-80 bg-[#1e1e1e] border-2 border-gray-800 rounded-full px-5 py-2 focus:border-pink-500 outline-none text-sm text-white"
              placeholder="検索ワードを入力..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && search()}
            />
            <button
              onClick={search}
              className="bg-pink-600 hover:bg-pink-500 px-8 py-2 rounded-full font-bold text-sm transition-all shadow-lg active:scale-95 disabled:bg-gray-700"
              disabled={loading}
            >
              {loading ? "..." : "検索"}
            </button>
          </div>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {songs.map((song: any) => (
            <div
              key={song.contentId}
              className="bg-[#1e1e1e] rounded-xl overflow-hidden hover:scale-[1.02] transition-transform shadow-xl border border-gray-800"
            >
              <div className="aspect-video relative bg-gray-800">
                <img
                  src={`/api/thumb?id=${song.contentId}`}
                  alt={song.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <h2 className="text-xs font-bold line-clamp-2 h-10 mb-2 leading-tight text-gray-100">
                  {song.title}
                </h2>
                <div className="flex items-center justify-between text-[10px] text-gray-400">
                  <span>再生: {Number(song.viewCounter).toLocaleString()}</span>
                  <a
                    href={`https://www.nicovideo.jp/watch/${song.contentId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-700 hover:bg-gray-600 px-2 py-1 rounded transition-colors text-white"
                  >
                    視聴
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
