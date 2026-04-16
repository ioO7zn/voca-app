import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return new NextResponse(null, { status: 400 });

  try {
    // ステップ1: ニコニコの「動画情報API」にアクセスし、詳細データ(XML)をもらう
    const infoUrl = `https://ext.nicovideo.jp/api/getthumbinfo/${id}`;
    const infoRes = await axios.get(infoUrl, { timeout: 3000 });

    // ステップ2: データの中から <thumbnail_url>〜</thumbnail_url> に挟まれた「正解の画像URL」を抜き出す
    const match = infoRes.data.match(/<thumbnail_url>(.*?)<\/thumbnail_url>/);

    if (match && match[1]) {
      const exactThumbnailUrl = match[1];

      // ステップ3: 教えてもらった「正解のURL（ランダム数字付き）」に画像を取りに行く
      const imageRes = await axios.get(exactThumbnailUrl, {
        responseType: "arraybuffer",
        timeout: 3000,
        headers: { "User-Agent": "Mozilla/5.0" },
      });

      // 画像をブラウザに返す
      return new NextResponse(imageRes.data, {
        headers: {
          "Content-Type": "image/jpeg",
          "Cache-Control": "public, max-age=86400",
        },
      });
    }
  } catch (e) {
    console.error(`画像取得失敗 (${id}):`, e);
  }

  // 万が一失敗した場合は404
  return new NextResponse(null, { status: 404 });
}
