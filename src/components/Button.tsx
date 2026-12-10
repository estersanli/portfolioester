import type { ComponentPropsWithoutRef } from 'react';
export default function Button({className = '', type = 'button', ...props}: ComponentPropsWithoutRef<'button'>) {
  return <button type={type} className={`cursor-pointer rounded-full px-5 py-2.5 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-50 ${className}`} {...props} />;
}
