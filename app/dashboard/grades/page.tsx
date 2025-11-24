import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { BookOpen, TrendingUp, Award } from "lucide-react";

export default async function GradesPage() {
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
          grades: {
            include: {
              assignment: true,
            },
          },
        },
        orderBy: { lastName: "asc" },
      },
      assignments: {
        include: {
          grades: true,
        },
        orderBy: { dueDate: "desc" },
      },
    },
    orderBy: { name: "asc" },
  });

  const totalStudents = classes.reduce(
    (sum, cls) => sum + cls.students.length,
    0
  );

  const totalAssignments = classes.reduce(
    (sum, cls) => sum + cls.assignments.length,
    0
  );

  const calculateAverage = (
    grades: Array<{ points: number; assignment: { totalPoints: number } }>
  ) => {
    if (grades.length === 0) return 0;
    const totalPoints = grades.reduce((sum, g) => sum + g.points, 0);
    const totalPossible = grades.reduce(
      (sum, g) => sum + g.assignment.totalPoints,
      0
    );
    return totalPossible > 0 ? Math.round((totalPoints / totalPossible) * 100) : 0;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Grade Book</h1>
          <p className="text-gray-600 mt-1">
            View and manage student grades
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gray-600">Total Students</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {totalStudents}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gray-600">Assignments</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {totalAssignments}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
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
            <div className="bg-purple-100 p-3 rounded-lg">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {classes.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500 mb-4">
            Create a class to start grading assignments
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
          {/* Grades by Class */}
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
                      {classData.students.length !== 1 ? "s" : ""} •{" "}
                      {classData.assignments.length} assignment
                      {classData.assignments.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <Link
                    href={`/dashboard/classes/${classData.id}`}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>

              <div className="p-6">
                {classData.students.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">
                    No students in this class yet
                  </p>
                ) : classData.assignments.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">
                    No assignments created yet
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
                            Grades Recorded
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Average
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {classData.students.map((student) => {
                          const average = calculateAverage(student.grades);
                          const gradeColor =
                            average >= 90
                              ? "text-green-600"
                              : average >= 80
                              ? "text-blue-600"
                              : average >= 70
                              ? "text-yellow-600"
                              : average >= 60
                              ? "text-orange-600"
                              : "text-red-600";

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
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900">
                                  {student.grades.length} /{" "}
                                  {classData.assignments.length}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div
                                  className={`text-lg font-bold ${gradeColor}`}
                                >
                                  {average}%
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
