function DashboardCard({ title, value, color }) {

    return (

        <div className={`${color} rounded-xl shadow-lg p-6 text-white`}>

            <h3 className="text-lg font-semibold">

                {title}

            </h3>

            <h1 className="text-4xl font-bold mt-3">

                {value}

            </h1>

        </div>

    );

}

export default DashboardCard;