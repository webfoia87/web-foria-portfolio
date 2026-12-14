export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <div className="reveal grid items-center gap-12 md:grid-cols-[1fr_2fr]">
        <img src="/images/profile.svg" alt="Profile placeholder" width="320" height="320" loading="lazy" className="mx-auto w-64 rounded-3xl border border-gold/30 md:w-full" />
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">About Me</h2>
          <p className="mt-5 text-slate-300">I'm a passionate web developer focused on creating modern, responsive and user-friendly websites. I enjoy turning creative ideas into functional digital experiences.</p>
          <h3 className="mt-6 font-bold text-gold">My approach</h3>
          <p className="mt-1 text-slate-300">I start with the client's goal, design a clean layout, and build with reusable, readable code that works on every screen size.</p>
          <h3 className="mt-6 font-bold text-gold">My goals</h3>
          <p className="mt-1 text-slate-300">To keep learning, deliver reliable websites, and help businesses build a strong online presence.</p>
          <a href="#cv-placeholder" onClick={e => e.preventDefault()} title="Placeholder: add your CV file to /public and link it here" className="mt-8 inline-block rounded-full border border-gold/60 px-6 py-3 font-bold text-gold hover:bg-gold/10">Download CV (placeholder)</a>
        </div>
      </div>
    </section>
  )
}
