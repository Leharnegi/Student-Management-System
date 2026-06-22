import { useEffect, useState } from "react";
import {
  addStudent,
  deleteStudent,
  getAllStudents,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
    phone: "",
  });

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const response = await getAllStudents();
      setStudents(response.data);
    } catch (error) {
      console.error("Error while fetching students:", error);
    }
  };

  const handleChange = (event) => {
    setStudent({
      ...student,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await addStudent(student);

      setStudent({
        name: "",
        email: "",
        course: "",
        phone: "",
      });

      loadStudents();
    } catch (error) {
      console.error("Error while adding student:", error);
    }
  };
  const handleDelete = async (id) => {
  const isConfirmed = window.confirm(
    "Are you sure you want to delete this student?"
  );

  if (!isConfirmed) {
    return;
  }

  try {
    await deleteStudent(id);
    loadStudents();
  } catch (error) {
    console.error("Error while deleting student:", error);
  }
};

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5 shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Student Management System
            </h1>
            <p className="mt-1 text-sm text-indigo-100">
              Manage student records easily
            </p>
          </div>

          <div className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white">
            Total Students: {students.length}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Add Student Card */}
          <section className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-bold text-slate-800">Add Student</h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter student details below.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={student.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={student.email}
                  onChange={handleChange}
                  placeholder="student@email.com"
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Course
                </label>
                <input
                  type="text"
                  name="course"
                  value={student.course}
                  onChange={handleChange}
                  placeholder="e.g. B.Tech CSE"
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={student.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.99]"
              >
                Add Student
              </button>
            </form>
          </section>

          {/* Student List Card */}
          <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 lg:col-span-2">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Student List</h2>
                <p className="mt-1 text-sm text-slate-500">
                  All students saved in your database.
                </p>
              </div>
            </div>

            {students.length === 0 ? (
              <div className="flex min-h-80 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-3xl">
                  🎓
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-800">
                  No students found
                </h3>
                <p className="mt-1 max-w-sm text-sm text-slate-500">
                  Add your first student using the form on the left.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-6 py-4">ID</th>
                      <th className="px-6 py-4">Student</th>
                      <th className="px-6 py-4">Course</th>
                      <th className="px-6 py-4">Phone</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {students.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 text-sm font-medium text-slate-600">
                          #{student.id}
                        </td>

                        <td className="px-6 py-4">
                          <p className="font-semibold text-slate-800">
                            {student.name}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            {student.email}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {student.course}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {student.phone}
                        </td>
                        <td className="px-6 py-4">
  <button
    onClick={() => handleDelete(student.id)}
    className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
  >
    Delete
  </button>
</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;