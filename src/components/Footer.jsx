function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--color-bosque)',
        color: 'var(--color-salvia)',
        textAlign: 'center',
        padding: '1.5rem',
        marginTop: '3rem',
      }}
    >
      <p>RedTEA — La red de apoyo para familias con autismo · {new Date().getFullYear()}</p>
    </footer>
  );
}

export default Footer;