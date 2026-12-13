export default function(props){
        return(
           <>

            <div className="box container-fluid border p-3 rounded-2" style={{width:'450px'}}>
                <h3>Name : {props.name}</h3>
                <p>Email : {props.email}</p>
                <h6>City : {props.city}</h6>
                <h6>Company : {props.company}</h6>
                </div>
           </>
        )

}