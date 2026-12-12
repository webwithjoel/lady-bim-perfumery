export default function StatStrip() {
  const stats = ['Open 24 hours', 'Retail & wholesale', '9 ways to shop', '72hr custom orders']
  return (
    <section className="grid grid-cols-2 border-b border-brand/10 bg-white sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat} className="flex min-h-20 items-center justify-center border-r border-b border-brand/10 px-3 text-center text-xs font-semibold text-brand-dark sm:border-b-0">
          {stat}
        </div>
      ))}
    </section>
  )
}
