import logo from "../assets/logo.png";


function Header() {
  return (
    <div style={styles.header}>
      <img src={logo} alt="Dialled logo" style={styles.logo} />
    </div>
  );
}

export default Header;

const styles = {
  header: {
    height:40,             
    display: "flex",
    alignItems: "center",
  },
  logo: {
    height: 140,             
    width: "auto",
  },
};