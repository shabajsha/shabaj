export function Container({ className = "", ...rest }: React.ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`} {...rest} />;
}
