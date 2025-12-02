function Hd(){
    return(
        <header
         style={
            { backgroundColor : "black",
             padding : "20px",
             display : "flex",
             gap : "80px"
             }}>
            <h1><a href="" style={{ color : "white"}}>로고</a></h1>
            <nav>
                <ul style={{
                    display : "flex",
                    gap : "20px"
                    
                }}>
                    <li><a href="">메뉴1</a></li>
                    <li><a href="">메뉴2</a></li>
                    <li><a href="">메뉴3</a></li>
                    <li><a href="">메뉴4</a></li>
                    <li><a href="">메뉴5</a></li>
                </ul>
            </nav>    
        </header>
    )
}
export default Hd;