import Logo from "./Logo";
import Git from "../assets/github-icon-2.svg";

export const Sections = () => {
  return (
    <div className="flex font-stretch-50% items-center space-x-8 -mx-4 font-serif font-thin text-2xl  text-orange-100">
      <button className="hover:bg-orange-100 rounded-lg hover:text-orange-950 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg">About MoodVision-AI</button>
      <button className="hover:bg-orange-100 rounded-lg hover:text-orange-950 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg">Real-Time Assessment</button>
      <button className="hover:bg-orange-100 rounded-lg hover:text-orange-950 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg">About Me</button>
    </div>
  )
}

export function ProfileLink () {
  return (
    <div className="h-14 w-14 hover:rounded-lg transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg">
      <a href="https://github.com/joshdagla" target="_blank" rel="noopener noreferrer">
        <img src={Git} alt="GitHub Profile" className="h-full w-full" />
      </a>
    </div>
  )
}

const Header = () => {
  return (
    <header className="bg-slate-950 border-b-2 border-orange-100 sticky top-0 z-20 w-full">
        <div className="grid grid-cols-3 gap-8">
          <div className="flex items-center py-1 pl-4 space-x-3">
            <Logo />
            <h1 className="font-serif font-stretch-semi-condensed font-thin text-3xl text-orange-100">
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