import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ReportsPage({ auth }) {
  const [booksReport, setBooksReport] = useState([]);
  const [issuesReport, setIssuesReport] = useState([]);
  const [overduesReport, setOverduesReport] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8081/api/reports/books", {
      auth: { username: auth.username, password: auth.password }
    }).then(res => setBooksReport(res.data)).catch(e => setError("Books report error"));
    axios.get("http://localhost:8081/api/reports/active-issues", {
      auth: { username: auth.username, password: auth.password }
    }).then(res => setIssuesReport(res.data)).catch(e => setError("Active issues report error"));
    axios.get("http://localhost:8081/api/reports/overdues", {
      auth: { username: auth.username, password: auth.password }
    }).then(res => setOverduesReport(res.data)).catch(e => setError("Overdues report error"));
  }, [auth]);

  return (
    <div>
      <h3>Reports</h3>
      {error && <div className="error">{error}</div>}

      <div>
        <strong>Books Report:</strong>
        {booksReport.length === 0 ? <div>No books data found.</div> :
          <ul>{booksReport.map((b, idx) => <li key={idx}>{JSON.stringify(b)}</li>)}</ul>
        }
      </div>
      <div>
        <strong>Active Issues:</strong>
        {issuesReport.length === 0 ? <div>No active issues data found.</div> :
          <ul>{issuesReport.map((i, idx) => <li key={idx}>{JSON.stringify(i)}</li>)}</ul>
        }
      </div>
      <div>
        <strong>Overdues:</strong>
        {overduesReport.length === 0 ? <div>No overdue data found.</div> :
          <ul>{overduesReport.map((o, idx) => <li key={idx}>{JSON.stringify(o)}</li>)}</ul>
        }
      </div>
    </div>
  );
}
