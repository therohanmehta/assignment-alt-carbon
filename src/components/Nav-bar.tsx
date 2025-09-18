
const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-8">
    <div>
      <img
        className="w-80"
        src="/icons/alt-carbon-logo.png"
        alt="alt carbon logo"
      />
    </div>
    <ul>
      <li>
        <a
          href="#"
          className="italic text-white text-4xl font-display "
        >
          About the project
        </a>
      </li>
    </ul>
  </nav>
  )
}

export default Navbar