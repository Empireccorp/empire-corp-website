import * as React from "react"

const Button = React.forwardRef(({ className = "", variant = "default", size = "default", asChild = false, children, ...props }, ref) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none"
  
  const variants = {
    default: "bg-empire-blue text-white hover:bg-empire-blue hover:opacity-90",
    red: "bg-empire-red text-white hover:bg-empire-red hover:opacity-90",
    outline: "border-2 border-empire-blue text-empire-blue hover:bg-empire-blue hover:text-white",
    ghost: "text-empire-gray hover:bg-gray-100",
  }
  
  const sizes = {
    default: "h-10 py-2 px-4",
    sm: "h-9 px-3",
    lg: "h-11 px-8",
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`
  
  if (asChild && children && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: classes,
      ref,
      ...props
    })
  }
  
  return (
    <button
      className={classes}
      ref={ref}
      {...props}
    >
      {children}
    </button>
  )
})
Button.displayName = "Button"

export { Button }

