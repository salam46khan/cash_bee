import { Link } from "react-router";
import logo from "@/assets/images/flying money.gif"

export default function Logo() {
  return (
    <Link className="flex items-center text-primary hover:text-primary/90" to={'/'}>
      <img className="h-16" src={logo} alt="" />
      <h2 className="text-3xl uppercase"><span className="font-extrabold">Cash</span><span className="font-thin">Bee</span></h2>
    </Link>
  )
}