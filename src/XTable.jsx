import React, { useState } from "react";

const initialData = [
  { date: "2022-09-01", views: 100, article: "Article 1" },
  { date: "2023-09-01", views: 100, article: "Article 1" },
  { date: "2023-09-02", views: 150, article: "Article 2" },
  { date: "2023-09-02", views: 120, article: "Article 3" },
  { date: "2020-09-03", views: 200, article: "Article 4" },
];

function XTable() {
  const [data, setData] = useState(initialData);

  const sortByDate = () => {
    const sortedData = [...data].sort((a, b) => {
      if (a.date === b.date) {
        return b.views - a.views;
      }
      return new Date(b.date) - new Date(a.date);
    });
    setData(sortedData);
  };

  const sortByViews = () => {
    const sortedData = [...data].sort((a, b) => {
      if (a.views === b.views) {
        return new Date(b.date) - new Date(a.date);
      }
      return b.views - a.views;
    });
    setData(sortedData);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontWeight: "bold" }}>Date and Views Table</h1>
      <div style={{ marginBottom: "15px" }}>
        <button
          onClick={sortByDate}
          style={{
            padding: "5px 10px",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Sort by Date
        </button>
        <button
          onClick={sortByViews}
          style={{
            padding: "5px 10px",
            fontSize: "14px",
            marginLeft: "10px",
            cursor: "pointer",
          }}
        >
          Sort by Views
        </button>
      </div>
      <table
        style={{
          margin: "0 auto",
          borderCollapse: "collapse",
          fontSize: "16px",
          minWidth: "400px",
        }}
      >
        <thead>
          <tr>
            <th style={{ fontWeight: "bold", padding: "5px 10px" }}>Date</th>
            <th style={{ fontWeight: "bold", padding: "5px 10px" }}>Views</th>
            <th style={{ fontWeight: "bold", padding: "5px 10px" }}>Article</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td style={{ padding: "5px 10px" }}>{row.date}</td>
              <td style={{ padding: "5px 10px" }}>{row.views}</td>
              <td style={{ padding: "5px 10px" }}>{row.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default XTable;
