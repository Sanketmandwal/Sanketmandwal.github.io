const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

export function world(node) {
  const viewport = window.visualViewport
  const left = viewport?.offsetLeft ?? 0
  const top = viewport?.offsetTop ?? 0
  const width = viewport?.width ?? document.documentElement.clientWidth
  const height = viewport?.height ?? innerHeight
  return {
    minX: left, maxX: Math.max(left, left + width - node.offsetWidth),
    minY: top, maxY: Math.max(top, top + height - node.offsetHeight),
    w: node.offsetWidth, h: node.offsetHeight,
  }
}
export function constrain(point, bounds) {
  return { x: clamp(point.x, bounds.minX, bounds.maxX), y: clamp(point.y, bounds.minY, bounds.maxY) }
}


export function destination(bounds) {
  return {
    x: bounds.minX + Math.random() * (bounds.maxX - bounds.minX),
    y: bounds.minY + Math.random() * (bounds.maxY - bounds.minY),
  }
}
export function flightPath(start, end, b) {
  const dx = end.x - start.x, dy = end.y - start.y
  const bend = (Math.random() - .5) * .55
  const control = constrain({ x: (start.x + end.x) / 2 - dy * bend, y: (start.y + end.y) / 2 + dx * bend }, b)
  const loop = Math.random() < .14 ? Math.min(45, Math.hypot(dx, dy) * .14) : 0
  return t => {
    const u = 1 - t, angle = t * Math.PI * 4
    const radius = loop * Math.sin(Math.PI * t) ** 4
    return constrain({
      x: u*u*start.x + 2*u*t*control.x + t*t*end.x + radius*Math.sin(angle),
      y: u*u*start.y + 2*u*t*control.y + t*t*end.y + radius*Math.cos(angle),
    }, b)
  }
}