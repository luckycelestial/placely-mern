import { useEffect, useState } from "react";
import API from "../../components/api.js";

export default function AdminDashboard() {
  const [userdata, setUserdata] = useState([]);

  useEffect(() => {
    const getdata = async () => {
      try {
        const response = await API.get("/api/users/getusers");
        if (response.data.success === true) {
          setUserdata(response.data.data);
        } else {
          console.log(response.data.message);
        }
      } catch (error) {
        console.error(error.response?.data || error.message);
      }
    };
    getdata();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">ADMIN DASHBOARD</h1>
      <table className="w-full border border-gray-300 text-left">
        <thead>
          <tr className="bg-gray-100 border-b border-gray-300">
            <th className="p-2">S.NO</th>
            <th className="p-2">USER ID</th>
            <th className="p-2">NAME</th>
            <th className="p-2">EMAIL</th>
          </tr>
        </thead>
        <tbody>
          {userdata.map((user, index) => (
            <tr key={user._id} className="border-b border-gray-200">
              <td className="p-2">{index + 1}</td>
              <td className="p-2">{user._id}</td>
              <td className="p-2">{user.name}</td>
              <td className="p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
