import logo from "../assets/brain.png";

const Logo = () =>{
  return(
  <div className="pl-3 py-1"> 
    <div className = "h-20 w-20 bg-orange-100 border-2 rounded-full">
      <img src={logo} alt="logo" />
    </div>
  </div>
  )  
}

export default Logo