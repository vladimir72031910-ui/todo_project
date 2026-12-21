import FooterLists from "./footerLists";
function Footer() {
  return (
    <footer className="footer">
        <span className="todo-count">1 items left</span>
        <FooterLists />
       <button className="clear-completed">Clear completed</button>
    </footer>
  );
}

export default Footer;