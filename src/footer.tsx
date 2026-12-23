import type { Dispatch, SetStateAction } from "react";
import FooterLists from "./footerLists";



type FooterProps = {
  selectedFilter: string;
  setSelectedFilter: Dispatch<SetStateAction<string>>;
  ClearCompleted: ()=> void;
};


    

function Footer({ selectedFilter, setSelectedFilter, ClearCompleted }: FooterProps) {
  return (
    <footer className="footer">
        <span className="todo-count">1 items left</span>
        <FooterLists
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
        />
       <button className="clear-completed" onClick={ClearCompleted}>
        Clear completed
        </button>
    </footer>
  );
}

export default Footer;