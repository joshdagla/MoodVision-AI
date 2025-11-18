import Logo from "./Logo";
import Git from "../assets/github-icon-2.svg";

export const Sections = () => {
  return (
    <div className="flex font-stretch-50% items-center space-x-8 font-serif font-thin text-2xl text-white">
      <div className="hover:bg-slate-800 rounded-lg hover:border border-b-blue-200">About MoodVision-AI</div>
      <div className="hover:bg-slate-800 rounded-lg hover:border border-b-blue-200">Real-Time Assessment</div>
      <div className="hover:bg-slate-800 rounded-lg hover:border border-b-blue-200">About Us</div>
    </div>
  )
}

export function ProfileLink () {
  return (
    <div className="h-14 w-14 hover:rounded-lg hover:border border-b-blue-200">
      <a href="https://github.com/joshdagla" target="_blank" rel="noopener noreferrer">
        <img src={Git} alt="GitHub Profile" className="h-full w-full" />
      </a>
    </div>
  )
}

const Header = () => {
  return (
    <header className="bg-slate-900 sticky top-0 z-20 w-full">
      <div className="grid grid-cols-3 gap-8">
        <div className="flex items-center py-1 pl-4 space-x-3">
          <Logo />
          <h1 className="font-serif font-stretch-semi-condensed font-thin text-3xl text-white">
            MoodVision-AI
          </h1>
        </div>
        <div className="flex justify-center pt-1 pl-3">
          <Sections />
        </div>
        <div className="flex justify-end pt-5 pr-8">
          <ProfileLink />
        </div>
      </div>
    </header>
  );
};

export default Header;