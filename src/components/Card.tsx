import type { ComponentPropsWithoutRef } from 'react';
export default function Card({className = '', ...props}: ComponentPropsWithoutRef<'article'>) {
  return <article className={`rounded-2xl border border-border bg-surface ${className}`} {...props} />;
}
