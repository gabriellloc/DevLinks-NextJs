import * as Avatar from "@radix-ui/react-avatar";

export function Profile() {
  return (
    <section className="flex flex-col gap-2 text-center p-6">
      <div>
        <Avatar.Root className="inline-flex size-28 select-none items-center justify-center overflow-hidden rounded-[112px] align-middle">
          <Avatar.Image src="/avatar.png" />
          <Avatar.Fallback className="leading-1 flex size-full items-center justify-center bg-white text-[26px] font-medium text-slate-900">
            JS
          </Avatar.Fallback>
        </Avatar.Root>
      </div>

      <div>
        <span className="text-black dark:text-white text-4">@juliasilva</span>
      </div>
    </section>
  );
}
