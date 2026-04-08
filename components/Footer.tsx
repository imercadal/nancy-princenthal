export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <div className="wrapper row5">
      <div id="copyright" className="hoc clear">
        <p>Copyright &copy; {year} - All Rights Reserved - nancy-princenthal.com</p>
        <p>
          Template by{' '}
          <a href="https://www.os-templates.com/" target="_blank" rel="noopener noreferrer">
            OS Templates
          </a>
        </p>
      </div>
    </div>
  )
}
