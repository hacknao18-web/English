import { ExternalLink, RotateCcw, ThumbsDown, ThumbsUp, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { saveFlashcardStatus } from "../utils/storage";
import { speak } from "../utils/speech";

export default function Flashcard({ cards }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [oxfordPronunciations, setOxfordPronunciations] = useState({});
  const current = cards[index] ?? cards[0];

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [cards]);

  useEffect(() => {
    if (!current?.word || oxfordPronunciations[current.word]) return;

    let active = true;
    setOxfordPronunciations((items) => ({
      ...items,
      [current.word]: { loading: true }
    }));

    fetchOxfordPronunciation(current.word)
      .then((pronunciation) => {
        if (!active) return;
        setOxfordPronunciations((items) => ({
          ...items,
          [current.word]: { pronunciation }
        }));
      })
      .catch(() => {
        if (!active) return;
        setOxfordPronunciations((items) => ({
          ...items,
          [current.word]: { error: true }
        }));
      });

    return () => {
      active = false;
    };
  }, [current?.word, oxfordPronunciations]);

  if (!cards.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-slate-700">
        Bài này chưa có flashcard.
      </div>
    );
  }

  function rate(status) {
    saveFlashcardStatus(current.id, status);
    setFlipped(false);
    setIndex((index + 1) % cards.length);
  }

  const oxford = oxfordPronunciations[current.word];
  const oxfordUrl = makeOxfordUrl(current.word);

  return (
    <section className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[minmax(0,1fr)_420px]">
      <div>
        <button
          type="button"
          onClick={() => setFlipped((value) => !value)}
          className="min-h-72 w-full rounded-lg border border-slate-200 bg-white p-8 text-left shadow-soft transition hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900"
        >
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            Thẻ {Math.min(index, cards.length - 1) + 1}/{cards.length}
          </p>
          {!flipped ? (
            <div className="mt-8">
              <h2 className="text-4xl font-bold text-slate-950 dark:text-white">{current.word}</h2>
              <p className="mt-4 text-slate-500 dark:text-slate-400">Chạm để xem nghĩa và ví dụ.</p>
            </div>
          ) : (
            <div className="mt-8">
              <h2 className="text-3xl font-bold text-mint dark:text-emerald-300">{current.meaning}</h2>
              <p className="mt-5 text-lg font-semibold text-slate-950 dark:text-white">{current.example}</p>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{current.translation}</p>
            </div>
          )}
        </button>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => speak(current.word)}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Volume2 size={16} /> Nghe
          </button>
          <button
            type="button"
            onClick={() => rate("known")}
            className="inline-flex items-center gap-2 rounded-md bg-mint px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <ThumbsUp size={16} /> Biết rồi
          </button>
          <button
            type="button"
            onClick={() => rate("review")}
            className="inline-flex items-center gap-2 rounded-md bg-amber px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600"
          >
            <RotateCcw size={16} /> Học lại
          </button>
          <button
            type="button"
            onClick={() => rate("forgot")}
            className="inline-flex items-center gap-2 rounded-md bg-coral px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
          >
            <ThumbsDown size={16} /> Chưa nhớ
          </button>
        </div>
      </div>
      <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-6 lg:self-start">
        <p className="text-xs font-bold uppercase tracking-wide text-ocean">Oxford pronunciation</p>
        <h3 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">{current.word}</h3>
        {oxford?.loading ? (
          <p className="mt-4 text-slate-600 dark:text-slate-300">Đang lấy phiên âm từ Oxford...</p>
        ) : oxford?.pronunciation ? (
          <div className="mt-4 space-y-3">
            {oxford.pronunciation.br ? <PronunciationLine label="UK" value={oxford.pronunciation.br} /> : null}
            {oxford.pronunciation.us ? <PronunciationLine label="US" value={oxford.pronunciation.us} /> : null}
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <PronunciationLine label="IPA" value={current.ipa} />
            <p className="text-sm text-slate-500 dark:text-slate-400">Không lấy được Oxford, đang dùng phiên âm có sẵn.</p>
          </div>
        )}
        <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
          <iframe
            key={oxfordUrl}
            title={`Oxford pronunciation for ${current.word}`}
            src={oxfordUrl}
            className="h-[520px] w-full bg-white"
          />
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Nếu Oxford chặn hiển thị nhúng, dùng nút mở trang ngoài bên dưới.
        </p>
        <a
          href={oxfordUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ocean hover:underline"
        >
          Mở Oxford ngoài tab <ExternalLink size={14} />
        </a>
      </aside>
    </section>
  );
}

function PronunciationLine({ label, value }) {
  return (
    <div className="rounded-md bg-slate-50 p-4 dark:bg-slate-950">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-xl font-bold text-slate-950 dark:text-white">{value}</p>
    </div>
  );
}

function makeOxfordUrl(word) {
  return `https://www.oxfordlearnersdictionaries.com/search/english/?q=${encodeURIComponent(word)}`;
}

async function fetchOxfordPronunciation(word) {
  const url = makeOxfordUrl(word);
  const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(url)}`);
  if (!response.ok) throw new Error("Oxford pronunciation request failed");

  const data = await response.json();
  const html = data.contents;
  const br = findOxfordPhonetic(html, "phons_br");
  const us = findOxfordPhonetic(html, "phons_n_am");
  const fallback = [...html.matchAll(/<span class="phon">([^<]+)<\/span>/g)].map((match) => decodeHtml(match[1]));

  if (br || us) return { br, us };
  if (fallback.length) return { br: fallback[0], us: fallback[1] };
  throw new Error("Oxford pronunciation not found");
}

function findOxfordPhonetic(html, className) {
  const match = html.match(new RegExp(`<div[^>]*class="[^"]*${className}[^"]*"[^>]*>[\\s\\S]*?<span class="phon">([^<]+)<\\/span>`));
  return match ? decodeHtml(match[1]) : "";
}

function decodeHtml(value) {
  const element = document.createElement("textarea");
  element.innerHTML = value;
  return element.value;
}
