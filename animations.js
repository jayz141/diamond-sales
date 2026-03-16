// Diamond Sales — Animations

export function initAnimations() {
  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible')
        }, index * 100)
      }
    })
  }, observerOptions)

  // Observe product showcases
  document.querySelectorAll('.product-showcase').forEach(el => {
    el.classList.add('animate-on-scroll')
    observer.observe(el)
  })

  // Observe bento cards
  document.querySelectorAll('.bento-card').forEach(el => {
    el.classList.add('animate-on-scroll')
    observer.observe(el)
  })

  // Smooth scroll for navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute('href'))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
  })

  // Hide/show nav on scroll
  let lastScroll = 0
  const nav = document.querySelector('.nav')

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset
    
    if (currentScroll > 100) {
      nav.style.background = 'rgba(251, 251, 253, 0.95)'
    } else {
      nav.style.background = 'rgba(251, 251, 253, 0.8)'
    }
    
    lastScroll = currentScroll
  })
}
