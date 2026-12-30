import Image from "next/image";
import { DayBuilder } from "@/components/day-builder";
import { GetApp } from "@/components/get-app";
import { Phone } from "@/components/phone";
import { levels, rules, site } from "@/lib/site";

const screens = [
  { src: "/screens/home.webp", name: "Home", alt: "Home screen with Reps, Plates, a 12 day streak and a post from the Den" },
  { src: "/screens/check-in.webp", name: "Check in", alt: "Check-in screen with a circle around the gym on a map" },
  { src: "/screens/challenges.webp", name: "Challenges", alt: "Challenge list with a bench press match ready to start" },
  { src: "/screens/ranking.webp", name: "City ranking", alt: "Ranking of six Dens in Pune by Reps" },
  { src: "/screens/chat.webp", name: "Chat", alt: "Chat between two gym buddies" },
  { src: "/screens/explore.webp", name: "Explore", alt: "Full-screen workout post from a public Den" },
];

const plates = [
  { result: "Win", points: `+${rules.win}` },
  { result: "Draw", points: `+${rules.draw}` },
  { result: "Loss", points: `−${Math.abs(rules.loss)}` },
];

const questions = [
  {
    q: "What is a Den?",
    a: "Your gym inside the app. It has its own members, posts, challenges, total score and place in the city ranking. You can be in one Den at a time.",
  },
  {
    q: "My gym is not on the map. What now?",
    a: `Create its Den yourself while you are at the gym. It works right away for you and the friends you invite. It appears on the map and in the ranking once it has ${rules.membersToGoLive} members.`,
  },
  {
    q: "What is the difference between Reps and Plates?",
    a: "Reps are for effort: check-ins, posts, likes and streaks. They never go down, and they set your level. Plates are for challenges: you win them and you can lose them.",
  },
  {
    q: "Can someone check in from home?",
    a: `No. Check-in works only within ${rules.radiusM} m of the gym, once a day.`,
  },
  {
    q: "What happens to my score if I change gyms?",
    a: "It moves with you. Your old Den's total goes down and your new Den's total goes up.",
  },
  {
    q: "Do I have to post photos or videos?",
    a: "No. Check-ins, streaks and challenges work without a single post.",
  },
];

export default function Home() {
  return (
    <>
      {/* The picture stands on the edge of the next, lime section. */}
      <section className="relative">
        <div className="wrap grid items-center gap-x-6 gap-y-4 pt-12 lg:min-h-[640px] lg:grid-cols-[1fr_1.15fr] lg:pt-6">
          <div className="lg:pb-16">
            <h1 className="enter text-[clamp(2.7rem,6vw,4.9rem)] leading-[0.98]">Make your gym a team</h1>
            <p style={{ "--i": 1 } as React.CSSProperties} className="enter mt-6 max-w-[34ch] text-lg leading-relaxed text-soft sm:text-xl">
              DenReps turns your gym into a Den. Check in, keep your streak, win challenges and push your gym up the
              city ranking.
            </p>
            <div style={{ "--i": 2 } as React.CSSProperties} className="enter mt-8">
              <GetApp />
            </div>
          </div>
          <div style={{ "--i": 1 } as React.CSSProperties} className="enter relative z-10 mx-auto -mb-14 w-full max-w-[680px] lg:-mb-24 lg:-mr-10 lg:w-[calc(100%+40px)] lg:max-w-none">
            <Image
              src="/art/den.webp"
              alt="Two lifters training in a small neon-lit gym"
              width={1023}
              height={864}
              priority
              className="h-auto w-full"
            />
            <Image src="/icons/reps.webp" alt="" width={160} height={162} className="bob absolute left-[4%] top-[4%] h-auto w-[11%]" />
            <Image src="/icons/plates.webp" alt="" width={160} height={162} className="bob absolute right-[3%] top-[12%] h-auto w-[9%] [animation-delay:-2s]" />
            <Image src="/icons/streak.webp" alt="" width={160} height={201} className="bob absolute bottom-[14%] left-[5%] h-auto w-[10%] [animation-delay:-3.5s]" />
          </div>
        </div>
      </section>

      <section id="day" className="on-colour bg-lime pb-20 pt-24 text-night lg:pb-28 lg:pt-36">
        <div className="wrap">
          <div className="reveal mb-10 grid items-end gap-4 lg:grid-cols-[1.35fr_1fr]">
            <h2 className="title max-w-[16ch]">Every session counts for your Den</h2>
            <p className="text-lg">Tap what you did today and see what it is worth.</p>
          </div>
          <div className="reveal">
            <DayBuilder />
          </div>
          <p className="mt-5 text-[15px]">Points may change during the beta.</p>
        </div>
      </section>

      <section id="dens" className="overflow-clip py-20 lg:py-28">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="title reveal">Find your Den on the map</h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-soft">
              Drag the map to any city and see the Dens there. Ask to join yours, and an Admin or Trainer lets you in.
            </p>
            <h3 className="mt-10 text-2xl">No Den at your gym yet?</h3>
            <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-soft">
              Start it while you are there and invite your gym friends. At {rules.membersToGoLive} members it goes live
              on the map and joins the ranking.
            </p>
            <Image
              src="/art/map.webp"
              alt="A city block with a pin on every gym"
              width={1010}
              height={738}
              className="reveal mt-8 h-auto w-full max-w-[460px]"
            />
          </div>
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-6">
            <Phone src="/screens/map.webp" alt="Map with four Dens and the Pulse Lab Den selected" className="reveal" />
            <Phone src="/screens/den.webp" alt="The Iron Temple Den with its scores and top members" className="drift mt-16" />
          </div>
        </div>
      </section>

      <section id="challenges" className="on-colour bg-cyan pt-20 text-night lg:pt-24">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <h2 className="title reveal">Challenge a friend. A real person picks the winner.</h2>
          <div className="text-lg leading-relaxed">
            <p>
              Pick the lift, the friend and an invigilator: someone in your Den who you both accept. You lift, they
              watch, and they enter the result.
            </p>
            <dl className="mt-8 grid grid-cols-3 border-y-2 border-night">
              {plates.map((row) => (
                <div key={row.result} className="border-night px-4 py-4 first:pl-0 not-first:border-l-2">
                  <dt>{row.result}</dt>
                  <dd className="font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight">{row.points}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3">Plates for each result. You never drop below zero.</p>
          </div>
        </div>
        <Image
          src="/art/challenge.webp"
          alt="Two lifters on a platform with an invigilator between them raising a hand"
          width={976}
          height={613}
          className="reveal relative z-10 mx-auto -mb-16 mt-4 h-auto w-[min(100%-24px,860px)]"
        />
      </section>

      <section className="grid pt-16 lg:grid-cols-2">
        <div className="on-colour bg-amber text-night">
          <div className="mx-auto flex h-full max-w-[600px] flex-col px-5 py-16 lg:mr-0 lg:pr-14">
            <h2 className="title reveal">Don&apos;t break the streak</h2>
            <p className="mt-5 text-lg leading-relaxed">
              Check in at the gym each day and the flame keeps burning. Long streaks pay extra.
            </p>
            <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5">
              <div>
                <dt>Every 7 days</dt>
                <dd className="font-display text-4xl font-bold">+{rules.week} Reps</dd>
              </div>
              <div>
                <dt>Every 30 days</dt>
                <dd className="font-display text-4xl font-bold">+{rules.month} Reps</dd>
              </div>
            </dl>
            <Image src="/art/streak.webp" alt="A flame above a row of ticked days" width={792} height={710} className="reveal mx-auto mt-auto h-auto w-full max-w-[420px] pt-8" />
          </div>
        </div>
        <div className="bg-panel">
          <div className="mx-auto flex h-full max-w-[600px] flex-col px-5 py-16 lg:ml-0 lg:pl-14">
            <h2 className="title reveal">Take your city, one check-in at a time</h2>
            <p className="mt-5 text-lg leading-relaxed text-soft">
              A Den&apos;s score is the sum of its members. Every Den in the city is ranked, so the person on the next
              bench is on your side.
            </p>
            <Image src="/art/climb.webp" alt="Three lifters standing on stacks of plates of different heights" width={710} height={742} className="reveal mx-auto mt-auto h-auto w-full max-w-[420px] pt-8" />
          </div>
        </div>
      </section>

      <section id="levels" className="overflow-clip pt-20 lg:pt-28">
        <div className="wrap">
          <h2 className="title reveal max-w-[18ch]">Start as a Rookie. Become a Legend.</h2>
          <p className="mt-5 max-w-[52ch] text-lg text-soft">Your Reps set your level, and Reps never go down.</p>
          <ol className="mt-12 grid items-end gap-2 sm:mt-4 sm:grid-cols-5">
            {levels.map((level, i) => (
              <li
                key={level.name}
                style={{ "--i": i } as React.CSSProperties}
                className="step-up flex items-center gap-4 sm:block sm:text-center"
              >
                <Image
                  src={level.image}
                  alt=""
                  width={320}
                  height={320}
                  className="h-20 w-24 shrink-0 object-contain sm:mx-auto sm:mb-4 sm:h-32 sm:w-full"
                />
                <div
                  style={{ "--step": `${120 + i * 56}px` } as React.CSSProperties}
                  className="flex-1 border-t-4 border-lime bg-panel px-4 py-4 sm:h-(--step) sm:py-6"
                >
                  <h3 className="text-xl lg:text-2xl">{level.name}</h3>
                  <p className="mt-1 text-soft">
                    {level.reps === 0 ? "From day one" : `${level.reps.toLocaleString("en-IN")} Reps`}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line/60 py-20 lg:py-28">
        <div className="wrap reveal flex flex-wrap items-end justify-between gap-4">
          <h2 className="title">A look inside the app</h2>
          <p className="text-soft">Design preview with sample people. The final app may look a little different.</p>
        </div>
        <ul
          tabIndex={0}
          aria-label="App screens, scroll sideways"
          className="reveal mt-10 flex snap-x snap-mandatory scroll-px-[max(20px,calc((100vw-1200px)/2))] gap-5 overflow-x-auto px-[max(20px,calc((100vw-1200px)/2))] pb-6 [scrollbar-color:var(--color-line)_transparent]"
        >
          {screens.map((screen) => (
            <li key={screen.name} className="w-[240px] shrink-0 snap-start sm:w-[270px]">
              <Phone src={screen.src} alt={screen.alt} />
              <p className="mt-4 text-center font-display text-lg font-bold">{screen.name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-chalk text-night on-colour">
        <div className="wrap grid items-center gap-x-16 gap-y-10 py-20 lg:grid-cols-[1fr_1.2fr] lg:py-24">
          <div>
            <h2 className="title reveal">You choose what others see</h2>
            <Image src="/art/buddy.webp" alt="Two gym buddies bumping fists" width={810} height={715} className="reveal mt-8 h-auto w-full max-w-[440px]" />
          </div>
          <dl className="divide-y-2 divide-night border-y-2 border-night">
            {[
              ["Your location is not stored", "The app checks once that you are at the gym when you tap Check in. It does not follow you in the background."],
              ["Every Den sets who sees its posts", "Only members, everyone, or each member picks. A post you keep private stays private."],
              ["Joining needs a yes", "An Admin or Trainer accepts every new member. You can block or report anyone."],
              ["Leave whenever you want", `Delete your account in the app and your data is erased after ${rules.deleteAfterDays} days.`],
            ].map(([title, text]) => (
              <div key={title} className="reveal py-6">
                <dt className="font-display text-2xl font-bold">{title}</dt>
                <dd className="mt-2 max-w-[56ch] text-lg leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="questions" className="py-20 lg:py-28">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="title reveal">Questions</h2>
          <div className="divide-y divide-line border-y border-line">
            {questions.map((item) => (
              <details key={item.q} name="questions" className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-xl font-bold">
                  {item.q}
                  <span aria-hidden className="text-3xl font-normal text-lime transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 text-lg leading-relaxed text-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="on-colour overflow-clip bg-lime text-night">
        <div className="wrap grid items-center gap-10 py-16 sm:grid-cols-[1.4fr_1fr] lg:py-20">
          <div>
            <h2 className="reveal text-[clamp(2.5rem,6vw,4.6rem)] leading-none">Your Den needs you</h2>
            <p className="mb-8 mt-5 text-lg">For gym-goers aged {site.minimumAge} and over.</p>
            <GetApp on="lime" />
          </div>
          <div className="reveal mx-auto w-full max-w-[300px] rounded-[22%] bg-night p-[12%]">
            <Image src="/logo/bear.svg" alt="The DenReps bear" width={400} height={400} className="h-auto w-full" />
          </div>
        </div>
      </section>
    </>
  );
}
