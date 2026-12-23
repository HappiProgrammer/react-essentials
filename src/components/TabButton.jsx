{/*
export default function TabButton() {
    return <li><button>{props.children}</button></li>;
} */}

{/*
By using object destructuring, and pulling out the children prop, and storing it in it's own variable, it can be rewritten:
 */}

export default function TabButton({children, onClick, isSelected}) {
    console.log('TABBUTTON COMPONENT EXECUTING');
   {/* document.querySelector('button').addEventListener('click', () => {
    ...
    })
    How it's done in vanilla js. But in react we dont write imperative code but instead write declarative code.
    */} 

    return (
        <li>
            <button className={ isSelected ? 'active' : undefined} onClick={onClick}>{children}</button>
        </li>
    );
}