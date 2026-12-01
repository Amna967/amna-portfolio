// Combine class names, ignoring falsy values.
// Example: cn("px-4", isActive && "bg-primary")
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
