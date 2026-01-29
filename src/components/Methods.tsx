'use client'

import { methods, methodsArray } from '@/data/methods'

export default function Methods() {
  return (
    <section className="section py-16 bg-silver-100/50">
      <div className="container">
        <h2 className="text-2xl font-bold text-dark mb-12">How I Build Products</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {methodsArray.map((category) => (
            <div
              key={category.title}
              className="card p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-lg font-semibold text-dark">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-3">
                {category.items.map((item) => (
                  <li key={item.name}>
                    <h4 className="text-sm font-semibold text-dark mb-1">
                      {item.name}
                    </h4>
                    <p className="text-xs text-light">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Why Finance + Tech Converges */}
        <div className="mt-12 p-6 border-l-4 border-royal-600 bg-blue-50">
          <h3 className="text-lg font-semibold text-dark mb-3">
            Why Finance + Tech = Perfect Fit
          </h3>
          <ul className="space-y-2 text-sm text-light">
            <li>• CS Background → Data & logic foundation</li>
            <li>• Finance MBA → FinTech & WealthTech interest</li>
            <li>• Projects → AI + Finance intersection</li>
            <li className="font-semibold text-dark">→ Ready for modern wealth-tech products</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
