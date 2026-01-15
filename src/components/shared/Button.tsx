type ButtonProps = {
  label: string
  href?: string
}

const Button = ({ label, href }: ButtonProps) => (
  <a className="btn btn-primary" href={href}>
    {label}
  </a>
)

export default Button
