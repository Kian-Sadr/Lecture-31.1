const root = ReactDOM.createRoot(document.getElementById("root"));
//Finish Code

const buttons = [
   {num: 1, title: "Cat", funct: cat_pic},
   {num: 2, title: "Cloud", funct: cloud_pic},
   {num: 3, title: "Flower", funct: flower_pic}   
];

function cat_pic(){
   let new_code = <img src="cat.jpg"></img>
   root.render(<>{page} <br></br> {new_code}</>);
}

function cloud_pic(){
   let new_code = <img src="cloud.jpg"></img>
   root.render(<>{page} <br></br> {new_code}</>);
}

function flower_pic(){
   let new_code = <img src="flower.jpg"></img>
   root.render(<>{page} <br></br> {new_code}</>);
}


let page = <>
   <Blist/>
</>;
root.render(page);
