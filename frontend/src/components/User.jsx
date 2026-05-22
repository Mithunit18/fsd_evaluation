import { useState, useEffect } from "react"
import { toast } from "react-hot-toast"
import axios from "axios"

const User = () => {
    const [name, setName] = useState("")
    const [date, setDate] = useState("")
    const [time, setTime] = useState("")
    const [loading, setLoading] = useState(false)
    const [ booking ,setBooking] = useState([])

    useEffect(() => {
        fetchBooking()
    },[])

    const fetchBooking = async() => {
        const res = await axios.get(`http://localhost:5000/book/get`)
        setBooking(res.data)
    }

    const handleSubmit = async(e) => {
        e.preventDefault()
        setLoading(true)
        try {
            if(!name || !date || !time) {
                toast.error("all fields are required..!")
                return
            }
            const res = await axios.post(`http://localhost:5000/book/create`,{name,date,time})
            toast.success("Appointment booked successfully..!")

            return
        } catch (error) {
            toast.error("something went wrong..!")
            return
        } finally{
            setLoading(false)
            setName("")
            setDate("")
            setTime("")
        }
    }
    const handleReset = () => {
        setName("")
        setDate("")
        setTime("")
    }
        return (
        <main className="min-h-screen w-full mx-auto ">
            <section className="space-y-8 mt-12 flex justify-center flex-col items-center">
                <h1 className="text-center text-lg font-semibold">
                    <span className="text-purple-500 text-4xl">Welcome,</span> Please book your appointment.
                </h1>
                <form className=" bg-gray-200 p-24 pl-12 pb-12 rounded-lg shadow-md shadow-purple-500 space-y-4">
                    <p className="text-lg">Name</p>
                    <input
                        type="text"
                        placeholder="enter your name.."
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <p className="text-lg">Date</p>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-white px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <p className="text-lg">Time</p>
                    <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-white px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <div className="space-x-4">
                    <button onClick={handleSubmit} className="bg-purple-500 rounded-md px-4 py-2 mt-4 hover:bg-purple-600 cursor-pointer">
                        {loading ? "Booking..." : "Book"}
                    </button>
                    <button onClick={handleReset} className="bg-gray-500 space-x-4 rounded-md px-4 py-2 mt-4 hover:bg-gray-600 cursor-pointer">Reset</button>
                    </div>
                </form>
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Your Bookings:</h2>
                    {booking.map((book)=> (
                        <div key={book.id}>
                            <p className="text-lg">Name: {book.name}</p>
                            <p className="text-lg">Date: {book.date.split("T")[0]}</p>
                            <p className="text-lg">Time: {book.time}</p>
                            <hr className="my-4"/>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    )
}

export default User