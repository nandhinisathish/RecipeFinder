import "../css/Header.css";

const Header = ({onRandomRecipeClick, }) => {

  return (
   
      <header className="app-header">
        <h1 className="logo">🍽️ Recipe Finder</h1>
        <nav className="nav-tabs">
          <button>About</button>
          <button onClick={onRandomRecipeClick}>Get Random recipe</button>
          <button>Login/ Sign Up</button>
        </nav>
      </header>
    
  );
};

export default Header;
