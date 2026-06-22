import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="py-7">
      <div className="mx-auto flex max-w-page flex-col gap-2 px-5 text-center text-[12.5px] text-slate sm:flex-row sm:justify-between sm:text-left sm:px-8">
        <p className="font-mono">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono">Built by Vishal Kumar</p>
      </div>
    </footer>
  );
}
