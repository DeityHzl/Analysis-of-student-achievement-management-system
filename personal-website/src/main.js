import './style.css'
import { skills, projects } from './data.js'

/** 渲染技能卡片 */
function renderSkills() {
  const grid = document.getElementById('skills-grid')
  if (!grid) return

  grid.innerHTML = skills
    .map(
      (skill) => `
      <article class="skill-card">
        <h3>${skill.category}</h3>
        <ul>
          ${skill.items.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </article>
    `
    )
    .join('')
}

/** 渲染项目卡片 */
function renderProjects() {
  const grid = document.getElementById('projects-grid')
  if (!grid) return

  grid.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card">
        <div class="project-body">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tags">
            ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
          </div>
        </div>
        <div class="project-links">
          <a href="${project.link}" target="_blank" rel="noopener">源码</a>
          <a href="${project.demo}" target="_blank" rel="noopener">预览</a>
        </div>
      </article>
    `
    )
    .join('')
}

/** 主题切换：读取 localStorage，支持系统偏好 */
function initTheme() {
  const toggle = document.querySelector('.theme-toggle')
  const stored = localStorage.getItem('theme')

  // 优先使用用户保存的主题，否则跟随系统
  if (stored === 'light' || stored === 'dark') {
    document.documentElement.setAttribute('data-theme', stored)
  }

  toggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme')
    const next = current === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  })
}

/** 移动端导航菜单 */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle')
  const navLinks = document.querySelector('.nav-links')

  toggle?.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true'
    toggle.setAttribute('aria-expanded', String(!expanded))
    navLinks?.classList.toggle('open')
  })

  // 点击链接后关闭菜单
  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle?.setAttribute('aria-expanded', 'false')
      navLinks.classList.remove('open')
    })
  })
}

/** 滚动时高亮当前导航项 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]')
  const navItems = document.querySelectorAll('.nav-links a')

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id
          navItems.forEach((item) => {
            item.classList.toggle('active', item.getAttribute('href') === `#${id}`)
          })
        }
      })
    },
    { rootMargin: '-40% 0px -55% 0px' }
  )

  sections.forEach((section) => observer.observe(section))
}

/** 滚动入场动画 */
function initRevealAnimation() {
  const targets = document.querySelectorAll(
    '.section-header, .about-grid, .skill-card, .project-card, .contact-wrapper'
  )

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )

  targets.forEach((el) => {
    el.classList.add('reveal')
    observer.observe(el)
  })
}

/** 联系表单校验与提交（前端模拟） */
function initContactForm() {
  const form = document.getElementById('contact-form')
  const successMsg = document.getElementById('form-success')

  form?.addEventListener('submit', (e) => {
    e.preventDefault()
    let valid = true

    // 清除旧错误
    form.querySelectorAll('.form-error').forEach((el) => (el.textContent = ''))

    const name = form.querySelector('#name')
    const email = form.querySelector('#email')
    const message = form.querySelector('#message')

    if (!name.value.trim()) {
      showError('name', '请输入姓名')
      valid = false
    }

    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      showError('email', '请输入有效邮箱')
      valid = false
    }

    if (!message.value.trim()) {
      showError('message', '请输入留言内容')
      valid = false
    }

    if (valid) {
      form.reset()
      successMsg.hidden = false
      setTimeout(() => {
        successMsg.hidden = true
      }, 4000)
    }
  })
}

function showError(field, msg) {
  const errorEl = document.querySelector(`.form-error[data-for="${field}"]`)
  if (errorEl) errorEl.textContent = msg
}

/** 页脚年份 */
function initFooter() {
  const yearEl = document.getElementById('year')
  if (yearEl) yearEl.textContent = String(new Date().getFullYear())
}

// 初始化
renderSkills()
renderProjects()
initTheme()
initMobileNav()
initScrollSpy()
initRevealAnimation()
initContactForm()
initFooter()
