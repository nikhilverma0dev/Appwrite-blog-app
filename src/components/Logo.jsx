const Logo = ({fontSize = "text-4xl", className}) => {
  return (
    <h1 className={`text-black font-bold ${fontSize} ${className}`}>BlogApp</h1>
  )
}

export default Logo