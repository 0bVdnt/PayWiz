export default function Appbar() {
    return <div className="shadow-lg h-16 flex justify-between items-center bg-white border-b border-gray-200">
        <div className="flex items-center h-full ml-6">
            <div className="text-2xl font-bold text-blue-600">PayWiz</div>
            <div className="text-sm text-gray-500 ml-2">App</div>
        </div>
        <div className="flex items-center">
            <div className="flex flex-col justify-center h-full mr-4 text-right">
                <div className="text-sm text-gray-600">Welcome back</div>
                <div className="text-sm font-medium text-gray-800">User</div>
            </div>
            <div className="rounded-full h-12 w-12 bg-gray-300 flex justify-center items-center mr-6 shadow-md">
                <div className="flex flex-col justify-center h-full text-xl text-gray-700 font-semibold">
                    U
                </div>
            </div>
        </div>
    </div>
}