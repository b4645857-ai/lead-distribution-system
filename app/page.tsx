"use client";

import { useEffect, useState } from "react";
export default function Home() {
  const [leads, setLeads] = useState([]);

useEffect(() => {

  fetchLeads();

}, []);

const fetchLeads = async () => {

  const res = await fetch("/api/leads");

  const data = await res.json();

  setLeads(data.data);

};
  return (
    <div className="min-h-screen bg-gray-200 p-10 text-black">
      
      <h1 className="text-4xl font-bold text-center mb-10 text-black">
        Lead Distribution System
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-md max-w-xl mx-auto">

        <h2 className="text-2xl font-semibold mb-4 text-black">
          Add New Lead
        </h2>

        <form
  className="space-y-4"
  onSubmit={async (e: any) => {

    e.preventDefault();

    const formData = {
  customerName: e.target[0].value.toString(),
phoneNumber: e.target[1].value.toString(),
city: e.target[2].value.toString(),
agent: e.target[3].value.toString(),
    };

    const res = await fetch("/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (res.ok) {

      alert("Lead Added Successfully");

      fetchLeads();

    } else {

      alert("Error Adding Lead");

    }

  }}
>

          <input
            type="text"
            placeholder="Customer Name"
            className="w-full border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Phone Number"
           className="w-full border p-3 rounded text-black bg-white"
          />

          <input
            type="text"
            placeholder="City"
            className="w-full border p-3 rounded"
          />

          <select className="w-full border p-3 rounded">
            <option>Select Agent</option>
            <option>Agent A</option>
            <option>Agent B</option>
          </select>

          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-3 rounded w-full"
          >
            Add Lead
          </button>

        </form>
        <div className="mt-10">

  <h2 className="text-2xl font-bold mb-4">
    Recent Leads
  </h2>

  <table className="w-full border">

    <thead className="bg-black text-white">
      <tr>
        <th className="p-3 border">Name</th>
        <th className="p-3 border">Phone</th>
        <th className="p-3 border">City</th>
        <th className="p-3 border">Agent</th>
      </tr>
    </thead>

    <tbody>

  {Array.isArray(leads) &&
      leads.map((lead: any, index: number) => (
      <tr key={index}>

        <td className="p-3 border">
          {lead.customerName}
        </td>

        <td className="p-3 border">
          {lead.phoneNumber}
        </td>

        <td className="p-3 border">
          {lead.city}
        </td>

        <td className="p-3 border">
          {lead.agent}
        </td>

      </tr>

  ))}

</tbody>
  </table>

</div>
      </div>
    </div>
  );
}