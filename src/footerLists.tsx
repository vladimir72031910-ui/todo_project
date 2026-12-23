import type { Dispatch, SetStateAction } from "react";

type FooterListsProps = {
  selectedFilter: string;
  setSelectedFilter: Dispatch<SetStateAction<string>>;
};

export function FooterLists({ selectedFilter, setSelectedFilter }: FooterListsProps ) {
    const buttons= ["All", "Active", "Completed"];
    return (
         <ul className="filters">
            {buttons.map((button, index) => (
                <li key={index}>
                    <button 
                        className={selectedFilter === button ? "selected" : ""} 
                        onClick={() => setSelectedFilter(button)}
                    >
                        {button}
                    </button>
                </li>
            ))}
         </ul>
    );
}


export default FooterLists;
