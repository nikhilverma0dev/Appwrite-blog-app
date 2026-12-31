const Container = ({className, children}) => {
  return (
    <div className={`w-full min-h-screen bg-gray-500 ${className}`}>
        {children}
    </div>
  )
}

export default Container