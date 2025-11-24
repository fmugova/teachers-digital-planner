import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Calendar, Users } from "lucide-react";

export default async function AttendancePage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    redirect("/auth/signin");
  }

  const classes = await prisma.class.findMany({
    where: { teacherId: userId },
    include: {
      students: {
        include: {
          attendance: {
            where: {
              date: {
                gte: new Date(new Date().setDate(new Date().getDate() - 30)),
              },
            },
            orderBy: { date: "desc" },
          },
        },
        orderBy: { lastName: "asc" },
      },
    },
    orderBy: { name: "asc" },
  });

  const today = new Date().toISOString().split("T")[0];

  const totalStudents = classes.reduce(
    (sum, cls) => sum + cls.students.length,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Attendance</h1>
          <p className="text-gray-600 mt-1">
            Track student attendance across all classes
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gray-600">Total Students</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {totalStudents}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gray-600">Classes</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {classes.length}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {classes.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500 mb-4">
            Create a class and add students to track attendance
          </p>
          <Link
            href="/dashboard/classes/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition inline-block"
          >
            Create Your First Class
          </Link>
        </div>
      ) : (
        <>
          {/* Attendance by Class */}
          {classes.map((classData) => (
            <div key={classData.id} className="bg-white rounded-lg shadow">
              <div
                className="p-6 border-b border-gray-200"
                style={{
                  borderLeft: `4px solid ${classData.color || "#3B82F6"}`,
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                      {classData.name}
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {classData.subject} • {classData.students.length} student
                      {classData.students.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <Link
                    href={`/dashboard/attendance/${classData.id}/take`}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                  >
                    Take Attendance
                  </Link>
                </div>
              </div>

              <div className="p-6">
                {classData.students.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">
                    No students in this class yet
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Student
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Recent Attendance
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Last 30 Days
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {classData.students.map((student) => {
                          const recentAttendance = student.attendance.slice(
                            0,
                            5
                          );
                          const presentCount = student.attendance.filter(
                            (a) => a.status === "present"
                          ).length;
                          const attendanceRate =
                            student.attendance.length > 0
                              ? Math.round(
                                  (presentCount / student.attendance.length) *
                                    100
                                )
                              : 0;

                          return (
                            <tr key={student.id}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">
                                  {student.firstName} {student.lastName}
                                </div>
                                {student.studentId && (
                                  <div className="text-sm text-gray-500">
                                    ID: {student.studentId}
                                  </div>
                                )}
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex space-x-1">
                                  {recentAttendance.map((attendance) => (
                                    <div
                                      key={attendance.id}
                                      className={`w-8 h-8 rounded flex items-center justify-center text-xs font-medium ${
                                        attendance.status === "present"
                                          ? "bg-green-100 text-green-800"
                                          : attendance.status === "absent"
                                          ? "bg-red-100 text-red-800"
                                          : attendance.status === "late"
                                          ? "bg-yellow-100 text-yellow-800"
                                          : "bg-blue-100 text-blue-800"
                                      }`}
                                      title={`${
                                        attendance.status
                                      } on ${new Date(
                                        attendance.date
                                      ).toLocaleDateString()}`}
                                    >
                                      {attendance.status[0].toUpperCase()}
                                    </div>
                                  ))}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="text-sm font-medium text-gray-900">
                                    {attendanceRate}%
                                  </div>
                                  <div className="ml-2 text-sm text-gray-500">
                                    ({presentCount}/{student.attendance.length})
                                  </div>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
