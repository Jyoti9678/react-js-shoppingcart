export default function Cart({ items, updateQty, removeItem }) {
    return (
        <div>
            {
               items.map((item)=>{
                <div>
                    key={item.id}
                    <style display="flex" gap="10px" marginBottom="10px"></style>
                    <span>{item.name}</span>
                    <span>${item.price}</span>
                    <input
                     type="number" 
                     min="1"
                     value={item.quantity}
                     onChange={(e)=>updateQty(item.id, parseInt(e.target.value))} />
            
                <button onClick={()=>removeItem(item.id)}>Remove</button>
                </div>
               }) }
        </div>
    );
}