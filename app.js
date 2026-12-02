/****
 * <div id="parent"><div id="child"><h1>I am an h1 tag</h1>
 * <h2></div>
 * <div id="child2">
 * <h1>I am an h1 tag</h1>
 * <h2>I am an h2 tag</h2>
 * </div> 
 */

const dom = React.createElement("div", {id:"parent"}, [React.createElement("div", {id:"child"},
    [React.createElement("h1", {}, "I am an h1 tag"),
    React.createElement("h2", {}, "I am an h2 tag")
    ]
), React.createElement("div", {id:"child2"},
    [React.createElement("h1", {}, "I am an h1 tag"),
    React.createElement("h2", {}, "I am an h2 tag")
    ]
)
]);
const heading = React.createElement("h1", {id:"heading", className:"heading"}, "Hello React from JavaScript");
const root = ReactDOM.createRoot(document.getElementById("root"));
console.log(dom);
root.render(dom);
