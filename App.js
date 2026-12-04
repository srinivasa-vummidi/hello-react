import React from "react";
import ReactDOM from "react-dom/client";

const dom = React.createElement("div", {id:"parent"}, [React.createElement("div", {id:"child"},
    [React.createElement("h1", {}, "This is Hello React"),
    React.createElement("h2", {}, "H2 Tag from hello react")
    ]
), React.createElement("div", {id:"child2"},
    [React.createElement("h1", {}, "I am an h1 tag"),
    React.createElement("h2", {}, "I am an h2 tag")
    ]
)
]);
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(dom);
