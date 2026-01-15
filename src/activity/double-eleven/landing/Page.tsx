import type { FC } from 'react';

const meta = {
  title: '双十一狂欢季',
  subtitle: '限时福利、爆款直降、满减叠券，一站式活动总览',
  bannerTag: '11.11 大促',
};

const highlights = [
  { title: '跨店满减', desc: '满300减50，可与优惠券叠加' },
  { title: '爆款直降', desc: '精选爆款低至5折起' },
  { title: '会员加码', desc: '会员专享加赠礼品与免邮' },
];

const timeLine = [
  { time: '11.01-11.03', name: '预热期', desc: '订金膨胀与收藏有礼' },
  { time: '11.04-11.10', name: '加购期', desc: '分时段领券与阶梯优惠' },
  { time: '11.11', name: '爆发期', desc: '全场最低价，限时秒杀' },
];

const productBlocks = [
  { title: '智能生活', desc: '好物焕新，居家升级' },
  { title: '美妆个护', desc: '热销大牌，超值套装' },
  { title: '数码家电', desc: '旗舰新品，直降惊喜' },
  { title: '服饰鞋包', desc: '潮流搭配，实惠到手' },
];

const LandingPage: FC = () => {
  return (
    <main className="min-h-screen bg-orange-50 px-4 py-8 font-sans text-slate-900 md:px-8 md:py-12">
      <header className="mx-auto max-w-4xl rounded-2xl bg-gradient-to-r from-red-500 to-orange-400 px-6 py-10 text-center text-white">
        <p className="mb-3 inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">
          {meta.bannerTag}
        </p>
        <h1 className="text-3xl font-bold md:text-4xl">{meta.title}</h1>
        <p className="mt-3 text-sm text-white/90 md:text-base">{meta.subtitle}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            className="rounded-xl bg-white px-5 py-2 text-sm font-semibold text-red-500 shadow"
            href="/activity/double-eleven/lottery"
          >
            去抽奖
          </a>
          <a
            className="rounded-xl border border-white px-5 py-2 text-sm font-semibold text-white"
            href="#products"
          >
            查看分会场
          </a>
        </div>
      </header>

      <section className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="rounded-xl bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
          >
            <h3 className="text-base font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto mt-8 max-w-5xl rounded-xl bg-white p-5">
        <h2 className="text-lg font-semibold">活动节奏</h2>
        <ol className="mt-4 grid gap-3">
          {timeLine.map((item) => (
            <li key={item.time} className="rounded-lg bg-orange-50 p-3">
              <strong className="block text-sm font-semibold text-red-500">{item.time}</strong>
              <span className="text-sm font-medium">{item.name}</span>
              <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="products" className="mx-auto mt-8 max-w-5xl">
        <h2 className="text-lg font-semibold">精选分会场</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productBlocks.map((item) => (
            <div key={item.title} className="rounded-xl bg-white p-4">
              <h3 className="text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              <button
                type="button"
                className="mt-3 rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white"
              >
                进入会场
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-5xl rounded-xl bg-white p-4">
        <h2 className="text-base font-semibold">规则说明</h2>
        <p className="mt-2 text-sm text-slate-600">
          页面为活动展示模板，价格与库存以实际页面为准，优惠叠加以结算页规则为准。
        </p>
      </section>
    </main>
  );
};

export default LandingPage;

