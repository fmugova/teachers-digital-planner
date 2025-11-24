import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, Mail, User as UserIcon } from "lucide-react";

export default async function StudentsPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    redirect("/auth/signin");
  }

  const classes = await prisma.class.findMany({
    where: { teacherId: userId },
    include: {
      students: {
        orderBy: { lastName: "asc" },
      },
    },
    orderBy: { name: "asc" },
  });

  const totalStudents = classes.reduce(
    (sum, cls) => sum + cls.students.length,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Students</h1>
          <p className="text-gray-600 mt-1">
            Manage all students across your classes
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600">Total Students</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {totalStudents}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600">Total Classes</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {classes.length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600">Average Class Size</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {classes.length > 0 ? Math.round(totalStudents / classes.length) : 0}
          </p>
        </div>
      </div>

      {classes.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500 mb-4">
            Create a class first before adding students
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
          {/* Students by Class */}
          {classes.map((classData) => (
            <div key={classData.id} className="bg-white rounded-lg shadow">
              <div
                className="p-6 border-b border-gray-200 flex items-center justify-between"
                style={{
                  borderLeft: `4px solid ${classData.color || "#3B82F6"}`,
                }}
              >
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
                  href={`/dashboard/classes/${classData.id}/students/new`}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Student</span>
                </Link>
              </div>
              <div className="p-6">
                {classData.students.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">
                    No students in this class yet
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {classData.students.map((student) => (
                      <Link
                        key={student.id}
                        href={`/dashboard/students/${student.id}`}
                        className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition group"
                      >
                        <div className="flex items-start space-x-3">
                          <div className="bg-gray-100 p-2 rounded-lg group-hover:bg-blue-100 transition">
                            <UserIcon className="h-5 w-5 text-gray-600 group-hover:text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 truncate">
                              {student.firstName} {student.lastName}
                            </h3>
                            {student.email && (
                              <div className="flex items-center text-sm text-gray-600 mt-1">
                                <Mail className="h-3 w-3 mr-1" />
                                <span className="truncate">{student.email}</span>
                              </div>
                            )}
                            {student.studentId && (
                              <p className="text-xs text-gray-500 mt-2">
                                ID: {student.studentId}
                              </p>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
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
