interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'center';
}

/**
 * Consistent editorial section heading with Royal Gold hairline accent.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = 'light',
  align = 'left',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-3xl flex-col ${alignment}`}>
      <div className={`mb-4 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="h-[1px] w-8 bg-[#D4AF37]" aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#D4AF37]">
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.65rem] ${
          isDark ? 'text-[#F5F0E6]' : 'text-[#171717]'
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${
            isDark ? 'text-[#F5F0E6]/78' : 'text-[#777777]'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
