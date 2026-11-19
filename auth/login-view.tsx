import type { ReactNode } from 'react';

const panelTitle = 'm-0 mb-3 font-heading text-[clamp(1.75rem,4vw,2.25rem)] leading-tight font-extrabold tracking-tight';
const description = 'm-0 mb-7 text-base leading-relaxed text-[#604b57]';
const label = 'mb-2 block text-sm font-bold';
const input = 'box-border min-h-12 w-full rounded-xl border border-solid border-[#927684] bg-white px-3.5 py-3 font-sans text-base text-[#2e1825] placeholder:text-[#74616c] focus:outline-2 focus:outline-offset-2 focus:outline-[#a0154a]';
const button = 'inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-0 bg-[#a0154a] px-4 py-3 font-sans text-base font-bold text-white hover:enabled:bg-[#84103d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a0154a] disabled:cursor-not-allowed disabled:opacity-65';
const linkButton = 'inline-flex min-h-11 cursor-pointer items-center rounded border-0 bg-transparent px-1 text-sm font-semibold text-[#901342] underline underline-offset-4 hover:text-[#58102c] focus-visible:outline-2 focus-visible:outline-offset-2';

const undergraduate = [
  ['BS Nursing', 'Bachelor of Science in Nursing'],
  ['BS Midwifery', 'Bachelor of Science in Midwifery'],
  ['BS Medical Technology', 'Bachelor of Science in Medical Technology'],
  ['BS Radiologic Technology', 'Bachelor of Science in Radiologic Technology'],
  ['BS Criminology', 'Bachelor of Science in Criminology'],
  ['BS Social Work', 'Bachelor of Science in Social Work'],
  ['BS Biology', 'Bachelor of Science in Biology'],
  ['BSBA', 'Bachelor of Science in Business Administration'],
  ['BSIT', 'Bachelor of Science in Information Technology'],
  ['BSHT', 'Bachelor of Science in Hospitality Technology'],
  ['BSTM', 'Bachelor of Science in Tourism Management'],
  ['BECEd', 'Bachelor of Early Childhood Education'],
  ['BEEd', 'Bachelor of Elementary Education'],
  ['BSEd', 'Bachelor of Secondary Education'],
  ['BSNEd', 'Bachelor of Special Needs Education'],
];
const graduate = [
  ['MPM', 'Master in Public Management'],
  ['MM-EdM', 'Master in Management Major in Educational Management'],
  ['MM-HRM', 'Master in Management Major in Human Resource Management'],
];

function Programs({ title, programs }: { title: string; programs: string[][] }) {
  return <section className="mb-4">
    <h3 className="m-0 mb-2 text-xs font-bold tracking-wide text-[#f9a8d1] uppercase">{title}</h3>
    <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
      {programs.map(([name, fullName]) => <li key={name} title={fullName}
        className="rounded-sm bg-white/[0.08] px-2.5 py-1 text-sm leading-snug">{name}</li>)}
    </ul>
  </section>;
}

function FormError({ id }: { id: string }) {
  return <p id={id} role="alert" hidden className="my-3 rounded-lg bg-[#fce6ed] px-3 py-2 text-sm text-[#821337]" />;
}

function CodeForm({ step, children }: { step: 'enroll' | 'challenge'; children: ReactNode }) {
  return <form id={step + 'Form'} noValidate>
    <label htmlFor={step + 'CodeInput'} className={label}>6-Digit Authenticator Code</label>
    <input id={step + 'CodeInput'} type="text" inputMode="numeric" autoComplete="one-time-code"
      maxLength={6} required placeholder="123456" className={input + ' text-center font-mono tracking-[0.35em]'} />
    <FormError id={step + 'Error'} />
    <button type="submit" id={step + 'Btn'} className={button + ' mt-4'}>{children}</button>
  </form>;
}

export default function LoginView() {
  return <main className="grid min-h-dvh bg-[#fffaf5] font-sans text-[#2e1825] min-[901px]:mx-auto min-[901px]:my-10 min-[901px]:min-h-[calc(100dvh-5rem)] min-[901px]:w-[calc(100%-4rem)] min-[901px]:max-w-[72rem] min-[901px]:grid-cols-2 min-[901px]:rounded-[1.5rem_0.5rem_0.5rem_1.5rem] min-[901px]:shadow-[0_4px_0_#e3d4cc,0_8px_0_#d0beb8,0_12px_0_#622b46,0_20px_36px_#35152624]">
    <section aria-label="Portal sign-in" className="flex justify-center bg-[repeating-linear-gradient(transparent_0_27px,#8e4c6010_27px_28px)] px-5 py-8 sm:px-8 sm:py-12 min-[901px]:items-center min-[901px]:rounded-l-3xl">
      <div className="box-border w-full max-w-[440px]">
        <div className="mb-8 flex items-center gap-3">
          <svg viewBox="0 0 42 42" className="size-12 shrink-0" aria-hidden="true" fill="none">
            <rect width="42" height="42" rx="10" fill="#E32B4F" />
            <circle cx="21" cy="11.5" r="2.2" fill="#FFFFFF" />
            <path d="M21 15V28.5M9.5 27.5V14L19.5 21.5M32.5 27.5V14L22.5 21.5M9.5 27.5C13.5 25 17.5 25.5 21 28.5C24.5 25.5 28.5 25 32.5 27.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <div className="font-heading text-xl font-extrabold">MyIMCC</div>
            <div className="text-sm text-[#604b57]">Iligan Medical Center College</div>
          </div>
        </div>
        <div id="stepSso">
          <h1 className={panelTitle}>Sign in to MyIMCC</h1>
          <p className={description}>Continue with your school Google account (@imcc.edu.ph).</p>
          <form id="ssoForm" noValidate>
            <label htmlFor="emailInput" className={label}>School email <span className="font-normal text-[#604b57]">(optional)</span></label>
            <input type="email" id="emailInput" placeholder="name@imcc.edu.ph" autoComplete="email" aria-describedby="emailHint" className={input} />
            <p id="emailHint" className="m-0 mt-2 text-sm leading-relaxed text-[#604b57]">Leave blank to choose your account on Google.</p>
            <button type="submit" id="ssoBtn" disabled className={button + ' mt-4'}>
              <svg className="size-[18px] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.761H12.545z" />
              </svg>
              <span id="ssoBtnText">Sign In with Google Account</span>
            </button>
            <FormError id="ssoError" />
          </form>
          <div id="demoAccessCard" hidden className="mt-5 rounded-xl border border-solid border-[#eadce2] bg-[#faf5f7] p-4">
            <h2 className="m-0 text-sm font-bold">Evaluator / Demo Access</h2>
            <p className="text-sm text-[#604b57]">Use one-click sign-in or the demo credentials below.</p>
            <div className="mb-3 text-xs [overflow-wrap:anywhere]">
              <div><b>Email:</b> <code id="demoEmailText">—</code></div>
              <div><b>Password:</b> <code id="demoPasswordText">—</code></div>
            </div>
            <button type="button" id="demoStudentBtn" className={button}>One-Click Sign In as Demo Student</button>
            <div id="demoStatus" role="status" className="mt-2 text-sm data-[state=error]:text-[#821337]" />
          </div>
        </div>
        <div id="stepEnroll" hidden>
          <h1 className={panelTitle}>Sync 2FA App</h1>
          <p className={description}>Scan the QR code with Google Authenticator to pair your app.</p>
          <div className="my-4 text-center">
            <img id="enrollQrImg" alt="MFA QR Code" width={160} height={160} className="rounded-lg bg-white p-2" />
            <div id="enrollSecret" className="my-2 font-mono text-sm [overflow-wrap:anywhere]">••••••••••••••••••••</div>
            <button type="button" id="toggleSecretBtn" className={linkButton}>Show Key</button>
          </div>
          <CodeForm step="enroll">Verify &amp; Activate 2FA</CodeForm>
          <div className="mt-3 text-center">
            <button type="button" id="skipEnrollBtn" className={linkButton}>Skip for now — continue to dashboard</button>
          </div>
        </div>
        <div id="stepChallenge" hidden>
          <h1 className={panelTitle}>Two-Factor Verification</h1>
          <p className={description}>Enter the six-digit code from your Google Authenticator app.</p>
          <CodeForm step="challenge">Verify TOTP Code</CodeForm>
          <div className="mt-3 text-center">
            <a href="mailto:support@imcc.edu.ph" className={linkButton}>Lost access to your authenticator? Contact IT Services to reset MFA</a>
          </div>
        </div>
        <div id="stepUnauthorized" hidden className="py-5 text-center">
          <h1 className={panelTitle} tabIndex={-1}>Institutional Account Required</h1>
          <p className={description}>Please sign in using your official school account (<b>@imcc.edu.ph</b>).</p>
          <button type="button" id="retrySsoBtn" className={button}>← Return to Sign-In</button>
        </div>
        <footer className="mt-7 border-0 border-t border-solid border-[#eadce2] pt-4 text-sm leading-relaxed text-[#604b57]">
          <p className="m-0">Staff accounts require two-factor verification. Students can enable it too.</p>
          <a href="mailto:support@imcc.edu.ph" className={linkButton + ' -ml-1'}>Contact IT Services</a>
        </footer>
      </div>
    </section>
    <section aria-label="About Iligan Medical Center College"
      className="relative flex justify-center bg-[#351526] px-5 py-8 text-[#fff2fa] sm:px-8 sm:py-12 min-[901px]:items-center min-[901px]:rounded-r-lg min-[901px]:bg-[linear-gradient(90deg,#210b18,#351526_3%,#462035_16%,#351526)]">
      <span aria-hidden="true" className="pointer-events-none absolute top-0 right-8 hidden h-9 w-5 bg-[#d6a177] [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)] min-[901px]:block" />
      <div className="w-full max-w-[460px]">
        <div className="mb-3 flex items-center gap-4">
          <img src="imcc-logo.jpg" alt="Iligan Medical Center College seal" width={56} height={56}
            className="size-14 shrink-0 [clip-path:polygon(29.3%_1.5%,70.2%_1.5%,99.7%_30%,99.7%_70%,70.4%_98.8%,29.7%_98.8%,0.3%_71%,0.3%_30.8%)]" />
          <h2 className="m-0 font-serif text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-semibold text-balance">Academic Gateway</h2>
        </div>
        <p className="m-0 mb-6 text-base leading-relaxed text-[#ecd3e1]">The college portal for students, faculty, and staff.</p>
        <div className="mb-5 border-0 border-l-2 border-solid border-[#d6a177] bg-white/[0.05] px-4 py-3">
          <h3 className="m-0 mb-2 text-xs font-bold tracking-wide text-[#f9a8d1] uppercase">Institutional Philosophy</h3>
          <blockquote className="m-0 font-serif text-base leading-relaxed text-[#fff2fa]">“Committed to developing globally competitive, compassionate healthcare practitioners, educators, and leaders anchored in academic excellence and community service.”</blockquote>
        </div>
        <Programs title="Undergraduate Programs" programs={undergraduate} />
        <Programs title="Graduate Programs" programs={graduate} />
        <div className="mt-6 border-0 border-t border-solid border-[#79415f] pt-4">
          <h3 className="m-0 text-sm font-bold">Official Accreditation</h3>
          <p className="m-0 mt-1 text-sm leading-relaxed text-[#ecd3e1]">Recognized by the Commission on Higher Education (CHED) and Department of Education (DepEd).</p>
        </div>
      </div>
    </section>
  </main>;
}
