import { useNavigate } from "react-router-dom"

function BestellItem(props) {

    const item = props.item
    const navigate = useNavigate()



    function navigateToProduct(item) {
        navigate(`/product/${item.name}`)
    }

    return (
        <div className="einzelnesElement" onClick={() => navigateToProduct(item)}>
            <p>
                <img src={`/${item.name.toLowerCase().replace(" ", "")}.png`}
                    alt={item.name}
                    style={{ height: '150px', width: '220px', justifyContent: "center" }} />

            </p>


            <p className="produktAuswählen" style={{ fontWeight: "bold" }}>{item.name} &nbsp;</p>



        </div>
    )

}

export default BestellItem