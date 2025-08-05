export default function Button({label, onClick}) {
    return <button 
        onClick={onClick} 
        type="button" 
        className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-3 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
    >
        {label}
    </button>
}  