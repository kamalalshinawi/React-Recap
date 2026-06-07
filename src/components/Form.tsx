

const Form = () => {
  return (
    <>
    <form id="form" className="flex flex-col gap-4">
        <label htmlFor="name">Name:</label> 
        <input type="text" id="name" name="name" className="border border-gray-300 rounded px-2 py-1" />

        <label htmlFor="email">Email:</label> 
        <input type="email" id="email" name="email" className="border border-gray-300 rounded px-2 py-1" />

        <button type="submit" className="bg-blue-500 text-white rounded px-4 py-2">
          Submit
        </button>
    </form>
    </>
  )
}

export default Form