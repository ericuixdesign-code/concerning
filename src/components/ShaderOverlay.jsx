export default function ShaderOverlay({
  preset = '019e2e09-586b-731f-b0fe-6a1de394e2b1',
  blend = 'mix-blend-color-dodge',
  opacity = 1,
  className = '',
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      data-shader-preset-id={preset}
      style={{ opacity }}
    >
      <div
        className={`absolute inset-0 bg-[linear-gradient(0deg,_rgba(8,_7,_15,_0.93)_0%,_rgba(8,_7,_15,_0.33)_50%,_rgba(8,_7,_15,_0.53)_100%)] ${blend}`}
        style={{ animation: 'shader-shift 6s ease-in-out infinite' }}
      />
      <div className={`shader-noise absolute inset-[-50%] opacity-[0.12] ${blend}`} />
    </div>
  )
}
