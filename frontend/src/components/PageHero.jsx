export default function PageHero({
  badge,
  title,
  subtitle,
  bgImage,
  align = 'center', // 'center' or 'left'
  compact = false,
}) {
  const isLeft = align === 'left';

  return (
    <section
      className={`${compact ? 'py-4 mb-4' : 'py-5'} border-bottom position-relative`}
      style={{
        backgroundImage: bgImage
          ? `linear-gradient(135deg, rgba(249, 236, 235, 0.85) 0%, rgba(252, 248, 245, 0.80) 100%), url("${bgImage}")`
          : 'linear-gradient(135deg, var(--elzora-soft-blush) 0%, var(--elzora-warm-ivory) 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderColor: 'rgba(213,169,167,0.4)',
      }}
    >
      <div
        className={`container ${compact ? 'py-2' : 'py-lg-3'} ${
          isLeft ? 'text-start' : 'text-center'
        }`}
      >
        {badge && (
          <span
            className={
              isLeft
                ? 'text-uppercase fw-bold d-block mb-1 small'
                : 'badge-elzora mb-3 d-inline-block'
            }
            style={
              isLeft
                ? { color: 'var(--elzora-burgundy)', letterSpacing: '0.08em' }
                : undefined
            }
          >
            {badge}
          </span>
        )}

        <h1 className={`${compact ? 'fw-bold mb-1' : 'display-4 fw-bold mb-2'}`}>
          {title}
        </h1>

        {subtitle && (
          <p
            className={`${
              compact ? 'text-muted mb-0' : `lead ${isLeft ? '' : 'mx-auto'} mb-0`
            }`}
            style={{
              maxWidth: '640px',
              color: 'var(--elzora-muted)',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}