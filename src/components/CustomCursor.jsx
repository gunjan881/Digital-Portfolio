import { useEffect, useRef } from 'react'

function CustomCursor() {
  const cursor = useRef(null)
  const follower = useRef(null)

  useEffect(() => {
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let followX = x
    let followY = y

    const move = (event) => {
      x = event.clientX
      y = event.clientY
      if (cursor.current) {
        cursor.current.style.transform = `translate3d(${x - 7}px, ${y - 7}px, 0)`
      }
    }

    const animate = () => {
      followX += (x - followX) * 0.14
      followY += (y - followY) * 0.14
      if (follower.current) {
        follower.current.style.transform = `translate3d(${followX - 18}px, ${followY - 18}px, 0)`
      }
      requestAnimationFrame(animate)
    }

    const magneticItems = document.querySelectorAll('.magnetic')
    const offFns = []
    magneticItems.forEach((item) => {
      const onMove = (event) => {
        const rect = item.getBoundingClientRect()
        const dx = event.clientX - (rect.left + rect.width / 2)
        const dy = event.clientY - (rect.top + rect.height / 2)
        item.style.transform = `translate(${dx * 0.14}px, ${dy * 0.14}px)`
      }
      const onLeave = () => {
        item.style.transform = 'translate(0, 0)'
      }
      item.addEventListener('mousemove', onMove)
      item.addEventListener('mouseleave', onLeave)
      offFns.push(() => {
        item.removeEventListener('mousemove', onMove)
        item.removeEventListener('mouseleave', onLeave)
      })
    })

    window.addEventListener('mousemove', move)
    const frame = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(frame)
      offFns.forEach((off) => off())
    }
  }, [])

  return (
    <>
      <div ref={follower} className="custom-cursor-follower" />
      <div ref={cursor} className="custom-cursor-dot" />
    </>
  )
}

export default CustomCursor
