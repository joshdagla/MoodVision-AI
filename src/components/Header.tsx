import Logo from "./Logo"

//Needs to contain logo, title, About MoodVision-AI, Real-Time Assessment, About Us
export const Sections = () => {
  return(
        <div className="pr-6 flex space-x-6 justify-end">
          <div>About MoodVision-AI</div>
          <div>Real-Time Assessment</div>
          <div>About Us</div>
        </div>
  )
}

const Header = () => {
  return(
      <header className="bg-slate-900 sticky top-0 z-[20] w-full flex items-center justify-between">
        <div className="py-1 flex items-center">
          <Logo />
          <h1 className="font-serif font-stretch-semi-condensed font-thin text-3xl p-5 text-white justify-between">MoodVision-AI</h1>
        </div>
        <h2 className="font-serif font-stretch-semi-condensed font-thin text-2xl text-white">
          <Sections />
        </h2>
      </header>
  )
}

export default Header;