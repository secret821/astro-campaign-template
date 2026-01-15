import { type FC, useMemo, useRef, useState } from 'react';

const wheelPrizes = [
  { label: '满300减50', desc: '跨店可用' },
  { label: '免邮券', desc: '限时使用' },
  { label: '9折券', desc: '指定会场' },
  { label: '品牌礼包', desc: '随机赠品' },
  { label: '谢谢参与', desc: '下次再来' },
  { label: '秒杀资格', desc: '优先入场' },
];

const rules = [
  '每个账号每日可抽 1 次，分享后可加 1 次。',
  '奖品以实际发放为准，优惠券有效期 24 小时。',
  '如有疑问请联系在线客服。',
];

const LotteryPage: FC = () => {
  const prizes = useMemo(() => wheelPrizes, []);
  const segmentCount = prizes.length;
  const segmentAngle = 360 / segmentCount;
  const segmentOffset = -segmentAngle / 2;
  const wheelSize = 320;
  const labelRadius = wheelSize / 2 - 32;
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const rotationRef = useRef(0);

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    const nextIndex = Math.floor(Math.random() * segmentCount);
    const rounds = 5;
    const targetCenter = segmentOffset + (nextIndex + 0.5) * segmentAngle;
    const current = ((rotationRef.current % 360) + 360) % 360;
    const delta = 360 * rounds + (360 - targetCenter) - current;
    rotationRef.current += delta;
    setRotation(rotationRef.current);

    window.setTimeout(() => {
      setResult(prizes[nextIndex].label);
      setSpinning(false);
    }, 2800);
  };

  return (
    <main className="min-h-screen bg-orange-50 px-4 py-8 font-sans text-slate-900 md:px-8 md:py-12">
      <header className="mx-auto max-w-4xl text-center">
        <h1 className="text-3xl font-bold md:text-4xl">双十一大转盘</h1>
        <p className="mt-2 text-sm text-slate-600 md:text-base">抽奖赢福利，惊喜不停</p>
      </header>

      <section className="mx-auto mt-6 max-w-4xl rounded-2xl bg-white p-6 text-center">
        <div className="relative mx-auto flex items-center justify-center" style={{ width: wheelSize, height: wheelSize }}>
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <div className="mx-auto h-0 w-0 -translate-y-[20px] border-x-[14px] border-b-[42px] border-x-transparent border-b-yellow-300 drop-shadow-md" />
            <div className="mx-auto h-0 w-0 -translate-y-[56px] border-x-[10px] border-b-[32px] border-x-transparent border-b-yellow-500" />
          </div>

          <div
            className="relative transition-transform duration-[2800ms] ease-out"
            style={{ width: wheelSize, height: wheelSize, transform: `rotate(${rotation}deg)` }}
          >
            <div
              className="absolute inset-0 rounded-full border-[10px] border-purple-200/70 shadow-inner"
              style={{
                background:
                  'conic-gradient(from -90deg, #c4b5fd 0deg 60deg, #ede9fe 60deg 120deg, #c4b5fd 120deg 180deg, #ede9fe 180deg 240deg, #c4b5fd 240deg 300deg, #ede9fe 300deg 360deg)',
              }}
            />
            <div className="absolute inset-[12%] rounded-full bg-white/70 shadow-inner" />
            <div className="absolute inset-[7%] rounded-full border-8 border-purple-100/80" />

            {prizes.map((item, index) => {
              const angle = segmentOffset + (index + 0.5) * segmentAngle;
              return (
                <div
                  key={item.label}
                  className="absolute left-1/2 top-1/2 text-xs font-semibold text-slate-700"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${labelRadius}px)`,
                    transformOrigin: 'center',
                  }}
                >
                  <div
                    className="w-24 text-center leading-tight"
                  >
                    <span className="block text-[11px] font-semibold text-purple-700">{item.label}</span>
                    <span className="block text-[10px] text-purple-400">{item.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="absolute z-30 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-yellow-200 to-yellow-400 text-base font-semibold text-orange-600 shadow"
            onClick={handleSpin}
            disabled={spinning}
          >
            抽
          </button>
        </div>

        <button
          type="button"
          className="relative z-10 mt-5 rounded-full bg-purple-600 px-6 py-2 text-sm font-semibold text-white shadow disabled:cursor-not-allowed disabled:bg-purple-300"
          onClick={handleSpin}
          disabled={spinning}
        >
          {spinning ? '抽奖中...' : '立即抽奖'}
        </button>
        <p className="mt-3 text-xs text-slate-500">示例页面仅展示样式，实际抽奖逻辑由业务接入。</p>
        {result ? (
          <p className="mt-3 text-sm font-semibold text-red-500">恭喜获得：{result}</p>
        ) : null}
      </section>

      <section className="mx-auto mt-8 max-w-4xl">
        <h2 className="text-lg font-semibold">奖品展示</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {wheelPrizes.map((item) => (
            <article key={item.label} className="rounded-xl bg-white p-4">
              <h3 className="text-base font-semibold">{item.label}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-4xl">
        <div className="rounded-xl bg-white p-4">
        <h2 className="text-base font-semibold">活动规则</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-600">
          {rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
        </div>
      </section>
    </main>
  );
};

export default LotteryPage;

