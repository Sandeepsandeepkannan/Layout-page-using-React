import { BrowserRouter,Routes,Route,Link,Navigate,Outlet } from "react-router-dom";


function Exams(){
  return  <div> There are many exams in the upcoming courses    </div>
}

function Programs(){
  return  <div> Programs are conducted very week </div>
}

function Scholarships(){
  return  <div> Scholarships are provided to all students    </div>
}

function Studymaterials(){
  return  <div> Studymaterials are available in the website  </div>
}

function Header(){
    
  return(
   <nav>
       <Link to="/page">Exams</Link>    |
       <Link to="/programs">Programs</Link>    |
       <Link to="/scholarships">Schlolarship</Link>   |  
       <Link to="/studymaterials">Studymaterials</Link>
               
   </nav>)
}

function Layout(){

    return <div style={{backgroundColor:"brown",minHeight: "100vh",width:"200vh",paddingLeft:"70vh"}}>
        <div style={{paddingTop:"5vh" , fontSize:"3vh"}}>
        <Header/>
        </div>
        <br />
        <div >
        <Outlet/>
        </div>
        <div style={{paddingTop:"5vh" , fontSize:"3vh", color:"black",paddingLeft:"0vh"}}>
            Online programs
        </div>
        <br />

    </div>
}





function Path(){

return (

<BrowserRouter>
  <Routes>
      
    <Route path="/"  element={<Layout/>}>
     <Route index element={<Navigate to="page" />} />
     <Route path ="page" element={<Exams/>}/> 
     <Route path ="programs" element={<Programs/>}/> 
     <Route path ="scholarships" element={<Scholarships/>}/> 
     <Route path ="studymaterials" element={<Studymaterials/>}/> 

    </Route>
     

     

  </Routes>
</BrowserRouter>
);
}

export default Path