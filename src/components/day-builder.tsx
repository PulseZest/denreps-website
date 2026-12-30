import Image from "next/image";
import { rules } from "@/lib/site";

const actions = [
  { label: "Check in at your gym", note: "Once a day, at the gym", reps: rules.checkIn, plates: 0, on: true },
  { label: "Post your workout", note: "Your first 3 posts of the day count", reps: rules.post, plates: 0, on: true },
  { label: "Get 10 likes", note: `${rules.like} Reps for each like`, reps: rules.like * 10, plates: 0, on: false },
  { label: "Win a challenge", note: "Judged in the gym by a person", reps: rules.played, plates: rules.win, on: false },
];

/** Tap what you did today. The sum is made in globals.css (.day), without JavaScript. */
export function DayBuilder() {
  return (
    <div className="day grid gap-4 lg:grid-cols-[1.35fr_1fr]">
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="sr-only">What did you do today?</legend>
        {actions.map((action) => (
          <label
            key={action.label}
            style={{ "--reps": action.reps, "--plates": action.plates } as React.CSSProperties}
            className="group relative flex cursor-pointer flex-col justify-between gap-6 rounded-3xl border-2 border-night/80 p-5 transition-[color,background-color,scale] active:scale-[0.97] has-checked:bg-night has-checked:text-chalk has-focus-visible:outline-3 has-focus-visible:outline-offset-3"
          >
            <span className="flex items-start justify-between gap-4">
              <span>
                <span className="block font-display text-xl font-bold leading-tight">{action.label}</span>
                <span className="mt-1 block text-[15px]">{action.note}</span>
              </span>
              <input type="checkbox" defaultChecked={action.on} className="mt-1 size-6 shrink-0 accent-lime [color-scheme:light]" />
            </span>
            <span className="flex flex-wrap gap-x-5 font-display text-2xl font-bold">
              <span className="group-has-checked:text-lime">+{action.reps} Reps</span>
              {action.plates > 0 && <span className="group-has-checked:text-cyan">+{action.plates} Plates</span>}
            </span>
          </label>
        ))}
      </fieldset>
      <div className="flex flex-col justify-between gap-8 rounded-3xl bg-night p-7 text-chalk" aria-live="polite">
        <p className="font-display text-xl font-bold">Your day</p>
        <div className="flex flex-wrap gap-x-10 gap-y-6">
          <p className="flex items-center gap-4">
            <Image src="/icons/reps.webp" alt="" width={64} height={65} />
            <span>
              <span className="total-reps block font-display text-6xl font-bold leading-none text-lime" />
              Reps
            </span>
          </p>
          <p className="flex items-center gap-4">
            <Image src="/icons/plates.webp" alt="" width={64} height={65} />
            <span>
              <span className="total-plates block font-display text-6xl font-bold leading-none text-cyan" />
              Plates
            </span>
          </p>
        </div>
        <p className="text-soft">Your Den gets the same points. If you move to another gym, your score comes with you.</p>
      </div>
    </div>
  );
}
