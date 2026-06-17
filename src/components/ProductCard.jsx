function Card({ name, username, phone, email, image }) {
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-center mb-4">
        <img 
          src={image} 
          alt={name} 
          className="w-24 h-24 rounded-full object-cover ring-4 ring-indigo-50"
        />
      </div>
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-800">{name}</h2>
        <h4 className="text-sm font-medium text-indigo-600">@{username}</h4>
      </div>
      <hr className="border-gray-100 my-3" />
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center justify-center gap-2">
          <span className="font-semibold text-gray-700">Tel:</span>
          <h3>{phone}</h3>
        </div>
        <div className="flex items-center justify-center gap-2">
          <span className="font-semibold text-gray-700">Email:</span>
          <h3 className="break-all">{email}</h3>
        </div>
      </div>
    </div>
  )
}

export default Card