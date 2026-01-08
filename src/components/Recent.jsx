import Avatar from 'react-avatar'
import userecent from '../hooks/userecent'

function Recent() {
  const { data, loading, error } = userecent();
  if (loading) return "loading....";
  if (error) return "Error occurred while fetching data";


  return (
    <div className="w-full bg-gray-700 min-h-[80vh]">
      <h1 className="text-white text-2xl font-bold p-4">
        Recent Transactions
      </h1>

      <div className="
    bg-gray-800 
    m-4 
    p-4 
    rounded-lg
    grid 
    grid-cols-3 
    sm:grid-cols-4 
    md:grid-cols-5 
    lg:grid-cols-6 
    gap-6
    place-items-center
  ">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center space-y-2"
          >
            <Avatar
              name={item.name}
              className="
                w-14 h-14
                md:w-16 md:h-16
                lg:w-20 lg:h-20
              "
              round
            />
            <span className="text-white text-sm truncate max-w-[64px]">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>

  )
}

export default Recent