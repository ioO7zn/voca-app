import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get("q");

  if (!keyword) {
    return NextResponse.json(
      { error: "キーワードが必要です" },
      { status: 400 },
    );
  }

  const url =
    "https://snapshot.search.nicovideo.jp/api/v2/snapshot/video/contents/search";

  try {
    const res = await axios.get(url, {
      params: {
        q: keyword,
        targets: "title,tags", // キーワードはタイトルとタグから探す
        fields: "contentId,title,viewCounter",
        _sort: "-viewCounter", // 再生数が多い順
        _limit: 12,

        // ▼ ここがタグ絞り込みの指定です（どれか1つでも含まれていればOKになります）▼
        "filters[tagsExact][0]": "VOCALOID",
        "filters[tagsExact][1]": "ボカロ",
        "filters[tagsExact][2]": "ボーカロイド",
        "filters[tagsExact][3]": "vocaloid",
        "filters[tagsExact][4]": "Synthesizer_V",
        "filters[tagsExact][5]": "UTAU",
      },
    });

    return NextResponse.json(res.data.data);
  } catch (err: any) {
    console.error("検索エラー:", err.message);
    return NextResponse.json({ error: "検索に失敗しました" }, { status: 500 });
  }
}
