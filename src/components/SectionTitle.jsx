import React from 'react'

const SectionTitle = ({ eyebrow, title, kicker }) => (
  <div className="mb-5">
    {eyebrow && <div className="label-eyebrow mb-2">{eyebrow}</div>}
    <h2 className="display-h text-2xl sm:text-3xl text-bone-50 leading-tight">
      {title}
    </h2>
    {kicker && (
      <p className="mt-1.5 text-sm text-bone-200/70 max-w-prose">{kicker}</p>
    )}
  </div>
)

export default SectionTitle
