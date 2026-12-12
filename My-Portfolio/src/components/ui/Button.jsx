export default function Button({ type = 'button', className = '', ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-yellow px-5 py-2 font-semibold text-midnight hover:brightness-110 motion-safe:transition-[filter] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  )
}
