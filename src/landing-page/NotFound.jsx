import { Link } from "react-router-dom";
function Found() {
    return ( 
        <div className="container  mt-5 p-5">
            <div className="row">
                <div className="col-6">
                <h2>404</h2>
                <h2 className="text-muted fs-4">Subha couldn't find that page</h2>
                <h3 style={{fontWeight:"600",color:"black",opacity:"0.7"}}>We couldn’t find the page you were looking for. 
                <Link to="/" style={{color:"blue",fontWeight:"700"}}>Visit Zerodha’s home page</Link></h3>
                </div>
            </div>
        </div>
     );
}

export default Found;