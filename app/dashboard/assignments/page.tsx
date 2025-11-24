import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, Calendar } from "lucide-react";

export default async function AssignmentsPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    redirect("/auth/signin");
  }

  const assignments = await prisma.assignment.findMany({
    where: {
      class: {
        teacherId: userId,
      },
    },
    include: {
      class: {
        select: {
          name: true,
          subject: true,
          color: true,
        },
      },
      _count: {
        select: {
          grades: true,
        },
      },
    },
    orderBy: { dueDate: "desc" },
  });

  const upcomingAssignments = assignments.filter(
    (a) => new Date(a.dueDate) >= new Date()
  );
  const pastAssignments = assignments.filter(
    (a) => new Date(a.dueDate) < new Date()
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
        <Link
          href="/dashboard/assignments/new"
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="h-5 w-5" />
          <span>New Assignment</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600">Total Assignments</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {assignments.length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600">Upcoming</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {upcomingAssignments.length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600">Past Due</h3>
          <p className="text-3xl font-bold text-gray-600 mt-2">
            {pastAssignments.length}
          </p>
        </div>
      </div>

      {/* Upcoming Assignments */}
      {upcomingAssignments.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Upcoming Assignments
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {upcomingAssignments.map((assignment) => (
              <Link
                key={assignment.id}
                href={`/dashboard/assignments/${assignment.id}`}
                className="block border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition"
                style={{
                  borderLeft: `4px solid ${assignment.class.color || "#3B82F6"}`,
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {assignment.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {assignment.class.name}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Due: {new Date(assignment.dueDate).toLocaleDateString()}
                      </span>
                      {assignment.category && (
                        <span className="px-2 py-1 bg-gray-100 rounded">
                          {assignment.category}
                        </span>
                      )}
                      <span>{assignment._count.grades} graded</span>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {assignment.totalPoints} pts
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Past Assignments */}
      {pastAssignments.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Past Assignments
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {pastAssignments.map((assignment) => (
              <Link
                key={assignment.id}
                href={`/dashboard/assignments/${assignment.id}`}
                className="block border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition opacity-75"
                style={{
                  borderLeft: `4px solid ${assignment.class.color || "#3B82F6"}`,
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {assignment.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {assignment.class.name}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Due: {new Date(assignment.dueDate).toLocaleDateString()}
                      </span>
                      {assignment.category && (
                        <span className="px-2 py-1 bg-gray-100 rounded">
                          {assignment.category}
                        </span>
                      )}
                      <span>{assignment._count.grades} graded</span>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {assignment.totalPoints} pts
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {assignments.length === 0 && (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500 mb-4">No assignments yet</p>
          <Link
            href="/dashboard/assignments/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition inline-block"
          >
            Create Your First Assignment
          </Link>
        </div>
      )}
    </div>
  );
}
