import React from 'react'
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import axios from 'axios';

const homePage = () => {
    const [getItem, setGetItems] = useState([]);
    const [addItem, setAddItem] = useState("");
    const [completed, setCompleted] = useState([]);

    const getItems = async () => {           //get the items
        try {
            const res = await axios.get('http://localhost:5000/api/getItems');
            setGetItems(res.data.data);
        } catch (error) {
            toast.error("failed to fetch the items");
        }
    }

    useEffect(() => {
        getItems();
    }, [])

    const addItems = async () => { // to add the items
        try {
            const res = await axios.post('http://localhost:5000/api/addItems', { name : addItem });
            toast.success("Item added successfully");
            getItems();
            setAddItem("");
        } catch (error) {
            toast.error("failed to add the items..!")
        }
    }

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/deleteItem/${id}`);
            toast.success("deleted successfully");
            getItems();
        } catch (error) {
            toast.error("failed to delete the item");
        }
    }

    const handleComplete = async (item) => {
        try {
            setCompleted([...completed, item]);
            await handleDelete(item.id);
            toast.success("Marked successfully");
        } catch (error) {
            toast.error("something went wrong")
        }
    }

    return (
        <div>
            <div>
                <input
                    type="text"
                    placeholder='Type your item...'
                    value={addItem}
                    onChange={(e)=>setAddItem(e.target.value)}
                />
                <button onClick={(e)=>addItems()}>Add</button>
                {getItem.length > 0 ? (
                    getItem.map((item, index) =>
                        <div key={item.id} className='grid grid-cols-6'>
                            <div>{item.name}</div>
                             <div>{new Date(item.created_at).toLocaleTimeString()}</div>
                            <button onClick={()=>handleComplete(item)}>Mark as Complete</button>
                            <button onClick={()=>handleDelete(item.id)}>Delete</button>
                        </div>
                    )
                ) : (
                    <p>No item Found</p>
                )}
                <div>Completed tasks</div>
                <div>
                    {completed.length > 0 ? (
                        completed.map((item,idx) => (
                            <div key={idx}>
                                <div>{item.name}</div>
                                <div>{Date(item.created_at)}</div>
                            </div>
                        ))
                    ):( <p>No taks completed</p>)}
                </div>
            </div>
        </div>
    )
}

export default homePage