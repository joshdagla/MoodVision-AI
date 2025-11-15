import logo from "../assets/emotion_logo.png";

const Logo = () =>{
  return(
  <div className="pl-3 py-1"> 
    <div className = "h-20 w-20">
      <img src={logo} alt="logo" />
    </div>
  </div>
  )  
}

export default Logo