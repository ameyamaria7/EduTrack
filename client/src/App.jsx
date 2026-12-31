
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = '/api/students'

function App() {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [rollNumber, setRollNumber] = useState('')
  const [course, setCourse] = useState('Computer Science')
  const [year, setYear] = useState('1')

  // Fetch students
  async function fetchStudents() {
    try {
      const response = await fetch(API_URL)
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to load students')
      }

      setStudents(result.data)
      setError('')
    } catch (err) {
      setError('Cannot connect to backend. Please check the server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  // Reset form
  function resetForm() {
    setName('')
    setEmail('')
    setRollNumber('')
    setCourse('Computer Science')
    setYear('1')
    setEditingId(null)
    setShowForm(false)
  }

  // Add or update student
  async function saveStudent(e) {
    e.preventDefault()
    setError('')

    const studentData = {
      name,
      email,
      rollNumber,
      course,
      year: Number(year)
    }

    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(studentData)
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to save student')
      }

      await fetchStudents()
      resetForm()
    } catch (err) {
      setError(err.message)
    }
  }

  // Edit student
  function editStudent(student) {
    setName(student.name)
    setEmail(student.email)
    setRollNumber(student.rollNumber)
    setCourse(student.course)
    setYear(String(student.year))
    setEditingId(student._id)
    setShowForm(true)
  }

  // Delete student
  async function deleteStudent(id) {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to delete student')
      }

      await fetchStudents()
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  // Search students
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>🎓 EduTrack</h2>
        <p className="menu-title">MAIN MENU</p>
        <div className="nav active">▦ Dashboard</div>
        <div className="nav">👨‍🎓 Students</div>
        <div className="nav">📚 Courses</div>
        <div className="nav">📊 Reports</div>
        <div className="sidebar-bottom">⚙️ Settings</div>
      </aside>

      <main className="main">

        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back, Admin! Here's your EduTrack overview. 🚀</p>
            <p style={{ color: '#16a34a', fontWeight: '600', marginTop: '6px' }}>
              🚀 AWS Deployment Verified
            </p>
          </div>
          <div className="admin">👤 Administrator</div>
        </header>

        <section className="stats">
          <div className="stat-card">
            <span>Total Students</span>
            <h1>{students.length}</h1>
            <p>Registered students</p>
          </div>

          <div className="stat-card">
            <span>Courses</span>
            <h1>08</h1>
            <p>Available courses</p>
          </div>

          <div className="stat-card">
            <span>Active Students</span>
            <h1>{students.length}</h1>
            <p>Currently enrolled</p>
          </div>

          <div className="stat-card">
            <span>Departments</span>
            <h1>04</h1>
            <p>Academic departments</p>
          </div>
        </section>

        <section className="student-section">

          <div className="section-header">
            <div>
              <h2>Student Management</h2>
              <p>Manage and monitor student records.</p>
            </div>

            <button onClick={() => {
              if (showForm) {
                resetForm()
              } else {
                setEditingId(null)
                setShowForm(true)
              }
            }}>
              + Add Student
            </button>
          </div>

          {error && <p className="error">{error}</p>}

          {showForm && (
            <form className="student-form" onSubmit={saveStudent}>

              <input
                required
                placeholder="Student Name"
                value={name}
                onChange={e => setName(e.target.value)}
              />

              <input
                required
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />

              <input
                required
                placeholder="Roll Number"
                value={rollNumber}
                onChange={e => setRollNumber(e.target.value)}
              />

              <select
                value={course}
                onChange={e => setCourse(e.target.value)}
              >
                <option>Computer Science</option>
                <option>Information Technology</option>
                <option>Electronics</option>
                <option>Mechanical</option>
              </select>

              <select
                value={year}
                onChange={e => setYear(e.target.value)}
              >
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>

              <button type="submit">
                {editingId ? 'Update Student' : 'Save Student'}
              </button>

              <button type="button" onClick={resetForm}>
                Cancel
              </button>

            </form>
          )}

          <input
            className="search"
            placeholder="🔍 Search students by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Email</th>
                  <th>Roll Number</th>
                  <th>Course</th>
                  <th>Year</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6">Loading students...</td>
                  </tr>
                ) : (
                  filteredStudents.map(student => (
                    <tr key={student._id}>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.rollNumber}</td>
                      <td>{student.course}</td>

                      <td>
                        <span className="year">
                          {student.year}
                          {student.year === 1 ? 'st' :
                            student.year === 2 ? 'nd' :
                              student.year === 3 ? 'rd' : 'th'} Year
                        </span>
                      </td>

                      <td>
                        <button onClick={() => editStudent(student)}>
                          Edit
                        </button>{' '}

                        <button
                          className="delete"
                          onClick={() => deleteStudent(student._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}

                {!loading && filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="6">No students found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

        <footer>
          © 2026 EduTrack | Student Management System
        </footer>

      </main>
    </div>
  )
}

export default App
