import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const planetTiltX = useMotionValue(0)
  const planetTiltY = useMotionValue(0)
  const smoothPlanetX = useSpring(planetTiltX, { stiffness: 90, damping: 22 })
  const smoothPlanetY = useSpring(planetTiltY, { stiffness: 90, damping: 22 })

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    planetTiltX.set(-y * 8)
    planetTiltY.set(x * 10)
  }

  return (
    <motion.section
      className="hero"
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => { planetTiltX.set(0); planetTiltY.set(0) }}
      initial={reduceMotion ? false : 'hidden'}
      animate={reduceMotion ? false : 'show'}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
    >
      <style>{`.hero{position:relative;isolation:isolate;display:flex;align-items:center;min-height:min(860px,calc(100svh - 78px));overflow:hidden;padding:clamp(96px,13vh,150px) 11vw clamp(90px,11vh,120px);background:radial-gradient(ellipse at 76% 43%,#2c2058 0,transparent 33%),radial-gradient(ellipse at 70% 70%,#12244a 0,transparent 40%),#080810}
.hero-copy{position:relative;z-index:2;max-width:590px}
.hero .eyebrow{margin-bottom:18px;color:#b6abdb}
.hero h1{font-size:clamp(48px,6.1vw,80px);line-height:1.055;margin:20px 0 24px}
.hero .intro{max-width:465px;color:#aaa8b7;font-size:15px;line-height:1.78}
.actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:30px}
.hero .actions .button,.hero .actions .text-link{transition:transform .25s ease,box-shadow .25s ease,color .25s ease,border-color .25s ease,background .25s ease}
.hero .actions .button:hover{transform:translateY(-3px);box-shadow:0 10px 28px #9277ff30}
.hero .actions .button.primary:hover{border-color:#c4b5ff;background:#b9a8ff;box-shadow:0 10px 30px #9277ff4a}
.hero .actions .button:not(.primary):hover{border-color:#a990ff88;background:#a990ff0b;color:#f2edff}
.hero .actions .text-link{padding-bottom:7px}
.hero .actions .text-link:hover{transform:translateY(-2px);color:#d9caff}
.hero-note{position:absolute;bottom:27px;left:clamp(25px,11vw,150px);display:flex;align-items:center;gap:11px;padding:9px 13px;border:1px solid #ffffff12;border-radius:30px;background:linear-gradient(100deg,#11101fb8,#10172bb8);color:#b1adbf;font:10px 'DM Mono';letter-spacing:.15px}
.live-dot{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:#a4e7c1;animation:availability-glow 3.2s ease-in-out infinite}
.note-line{width:32px;height:1px;margin:0 4px;background:linear-gradient(90deg,#645b79,#31547c)}
.hero-index{position:absolute;right:7vw;bottom:31px;color:#8d89a0;font:10px 'DM Mono'}
.stars{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(1px 1px at 16% 24%,#fff9,transparent),radial-gradient(1px 1px at 55% 18%,#fff8,transparent),radial-gradient(1px 1px at 86% 61%,#fff8,transparent),radial-gradient(2px 2px at 68% 83%,#fff8,transparent),radial-gradient(1px 1px at 37% 74%,#fff9,transparent);background-size:280px 240px;opacity:.65}
.orbit{position:absolute;top:8%;right:9%;width:48vw;height:48vw;border:1px solid #a990ff22;border-radius:50%;box-shadow:inset 0 0 40px #6c61ff08,0 0 34px #789cff0c}
.orbit-two{top:3%;right:3%;width:60vw;height:60vw;border-color:#79a6ff18}
.planet{position:absolute;top:17%;right:10%;width:min(34vw,430px);aspect-ratio:1;border-radius:50%;transform-style:preserve-3d;will-change:transform;background:radial-gradient(circle at 29% 25%,#f1e9ff 0,#b8a6ed 5%,#7765ad 13%,#433970 27%,#252543 49%,#111323 67%,#080a12 75%);box-shadow:inset -42px -34px 70px #03040bd9,inset 16px 12px 38px #d8ccff55,0 0 65px #8b70ff45,0 0 145px #688aff28,36px 26px 85px #070914aa;filter:saturate(1.12)}
.planet:before{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:radial-gradient(ellipse at 28% 22%,#ffffff8a 0,transparent 20%),radial-gradient(ellipse at 76% 76%,#687fff25 0,transparent 48%);content:'';mix-blend-mode:screen}
.planet:after{position:absolute;z-index:2;inset:35% -21%;border:1px solid #d2c5ff9c;border-radius:50%;box-shadow:0 0 14px #b7a0ff77,0 0 35px #7894ff3c;content:'';transform:rotate(-22deg) rotateY(62deg);animation:ring-orbit 28s linear infinite}
@keyframes ring-orbit{from{transform:rotate(-22deg) rotateY(62deg) rotateZ(0deg)}to{transform:rotate(-22deg) rotateY(62deg) rotateZ(360deg)}}
@keyframes availability-glow{0%,100%{box-shadow:0 0 8px #a4e7c188}50%{box-shadow:0 0 14px #a4e7c1,0 0 23px #a4e7c155}}
@media(max-width:1050px){
.hero{padding-right:8vw;padding-left:8vw}
.hero-copy{max-width:54%}
.planet{top:19%;right:5%;width:min(38vw,390px)}
.hero-note{left:8vw}
}
@media(max-width:860px){
.hero{min-height:calc(100svh - 72px);align-items:center;padding:clamp(95px,13vh,130px) 28px 105px;background:radial-gradient(ellipse at 82% 29%,#211b42 0,transparent 37%),radial-gradient(ellipse at 75% 75%,#101c38 0,transparent 42%),#080810}
.hero-copy{max-width:min(100%,560px)}
.hero h1{margin:18px 0 21px;font-size:clamp(46px,8vw,66px);line-height:1.04;letter-spacing:-.052em}
.hero .intro{max-width:470px;font-size:14px}
.planet{top:12%;right:-13%;width:min(48vw,270px);opacity:.48;box-shadow:inset -30px -25px 48px #03040bd9,inset 12px 9px 28px #d8ccff4c,0 0 55px #8b70ff40,0 0 110px #688aff22}
.orbit{top:7%;right:-19%;width:78vw;height:78vw}
.orbit-two{top:1%;right:-28%;display:block;width:95vw;height:95vw}
.hero-note{bottom:24px;left:28px;max-width:calc(100% - 56px);font-size:9px}
.hero-index{right:25px;bottom:29px}
}
@media(max-width:480px){
.hero{padding-right:22px;padding-left:22px}
.hero h1{font-size:clamp(43px,11.5vw,54px)}
.hero .actions{gap:12px;margin-top:24px}
.hero .actions .button{padding:13px 14px}
.hero-note{bottom:20px;left:22px;gap:8px;padding:8px 10px;font-size:8px}
.note-line{width:22px}
.hero-index{display:none}
.planet{top:10%;right:-21%;width:min(54vw,235px);opacity:.38}
}`}</style>
      <motion.div
        className="stars"
        aria-hidden="true"
        animate={reduceMotion ? {} : { opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <div className="orbit orbit-one" aria-hidden="true" />
      <div className="orbit orbit-two" aria-hidden="true" />
      <motion.div
        className="planet"
        aria-hidden="true"
        style={{ rotateX: smoothPlanetX, rotateY: smoothPlanetY, transformPerspective: 900 }}
        animate={reduceMotion ? {} : { rotate: 360, y: [0, -10, 0] }}
        transition={{ rotate: { duration: 100, repeat: Infinity, ease: 'linear' }, y: { duration: 7, repeat: Infinity, ease: 'easeInOut' } }}
      />
      <motion.div
        className="hero-copy"
        variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
      >
        <p className="eyebrow">FULL STACK DEVELOPER | FRONTEND &amp; BACKEND DEVELOPMENT · INDIA</p>
        <h1>Building digital<br />experiences <em>with<br />code &amp; AI.</em></h1>
        <p className="intro">I’m Swati Sinha, a full stack developer building scalable web applications, enterprise platforms, SaaS solutions, and thoughtful AI-powered features.</p>
        <div className="actions">
          <a className="button primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
          <a className="text-link" href="#contact">Contact me ↗</a>
        </div>
      </motion.div>
      <div className="hero-note"><span className="live-dot" aria-hidden="true" /> Available for opportunities <span className="note-line" aria-hidden="true" /> Scroll to explore ↓</div>
      <div className="hero-index" aria-hidden="true">01 / 06</div>
    </motion.section>
  )
}
