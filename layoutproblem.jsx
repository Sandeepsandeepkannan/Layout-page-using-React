import { BrowserRouter,Routes,Route,Link,Navigate,Outlet } from "react-router-dom";

function Homepage() {
  return <div>
    Welcome to allen
  </div>
}

function Class10page() {
  return <div>
      NEET programs for Class 11th
  </div>
}

function Class12page() {
  return <div>
      NEET programs for Class 12th
  </div>
}

function Noway() {
  return <div>Page Not Found</div>;
}

function Layout(){
  return <div>
   <Header/>
   <br />
   <Outlet/>
   <br />
   footer| lastthing

  </div>

}
function Header(){
   return (
   <nav>
    <Link to="/Home">Allen</Link> 

<br /><br />
    <Link to="/Home/class10">class 10</Link> 
<br /><br />
    <Link to="/Home/class12">class 12</Link> 
   </nav> 
   )

}



function Lay(){

   return (

<BrowserRouter>

<Routes>
 <Route path="/" element={<Navigate to="/Home" />} />   
 <Route path="/"  element={<Layout/>}>
   
   <Route path="/Home"  element={<Homepage/>}/>
   <Route path="/Home/class12"  element={<Class12page/>}/>
   <Route path="/Home/class10"  element={<Class10page/>}/>
   <Route path="*"  element={<Noway/>}/>
</Route>   

</Routes>
</BrowserRouter>)
}

export  default Lay