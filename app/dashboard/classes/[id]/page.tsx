import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { Users, Calendar, ClipboardList, Edit, Trash2, Plus } from "lucide-react";
import DeleteClassButton from "@/components/classes/DeleteClassButton";

interface ClassDetailPageProps {
  params: {
    id: string;
  };
}

export default async function ClassDetailPage({ params }: ClassDetailPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const classData = await prisma.class.findFirst({
    where: {
      id: params.id,
      teacherId: session.user.id,
    },
    include: {
      students: {
        orderBy: { lastName: "asc" },
      },
      lessons: {
        orderBy: { date: "desc" },
        take: 5,
      },
      assignments: {
        orderBy: { dueDate: "desc" },
        take: 5,
      },
      _count: {
        select: {
          students: true,
          lessons: true,
          assignments: true,
        },
      },
    },
  });

  if (!classData) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div
        className="bg-white rounded-lg shadow-lg p-6"
        style={{ borderLeft: `6px solid ${classData.color || "#3B82F6"}` }}
      >
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {classData.name}
            </h1>
            <p className="text-lg text-gray-600 mt-1">{classData.subject}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
              {classData.grade && <span>Grade {classData.grade}</span>}
              {classData.period && <span>Period {classData.period}</span>}
              <span>{classData.schoolYear}</span>
            </div>
            {classData.description && (
              <p className="text-gray-700 mt-4">{classData.description}</p>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Link
              href={`/dashboard/classes/${params.id}/edit`}
              className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            >
              <Edit className="h-4 w-4" />
              <span>Edit</span>
            </Link>
            <DeleteClassButton classId={params.id} className={classData.name} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Students</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {classData._count.students}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Lessons</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {classData._count.lessons}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Assignments</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {classData._count.assignments}
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <ClipboardList className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Students */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Students</h2>
          <Link
            href={`/dashboard/classes/${params.id}/students/new`}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>Add Student</span>
          </Link>
        </div>
        <div className="p-6">
          {classData.students.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No students enrolled yet
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {classData.students.map((student) => (
                <div
                  key={student.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition"
                >
                  <h3 className="font-semibold text-gray-900">
                    {student.firstName} {student.lastName}
                  </h3>
                  {student.email && (
                    <p className="text-sm text-gray-600 mt-1">{student.email}</p>
                  )}
                  {student.studentId && (
                    <p className="text-xs text-gray-500 mt-2">
                      ID: {student.studentId}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Lessons */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Recent Lessons</h2>
          <Link
            href="/dashboard/lessons/new"
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>Plan Lesson</span>
          </Link>
        </div>
        <div className="p-6">
          {classData.lessons.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No lessons planned yet</p>
          ) : (
            <div className="space-y-4">
              {classData.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {new Date(lesson.date).toLocaleDateString()}
                    {lesson.startTime && ` • ${lesson.startTime}`}
                  </p>
                  {lesson.description && (
                    <p className="text-sm text-gray-700 mt-2">
                      {lesson.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Assignments */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            Recent Assignments
          </h2>
          <Link
            href={`/dashboard/classes/${params.id}/assignments/new`}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>New Assignment</span>
          </Link>
        </div>
        <div className="p-6">
          {classData.assignments.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No assignments created yet
            </p>
          ) : (
            <div className="space-y-4">
              {classData.assignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {assignment.title}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Due: {new Date(assignment.dueDate).toLocaleDateString()}
                      </p>
                      {assignment.category && (
                        <span className="inline-block mt-2 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {assignment.category}
                        </span>
                      )}
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {assignment.totalPoints} pts
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
