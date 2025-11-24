import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus } from "lucide-react";

export default async function ClassesPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    return <div>Please sign in to view your classes.</div>;
  }

  const classes = await prisma.class.findMany({
    where: { teacherId: userId },
    include: {
      _count: {
        select: { students: true },
      },
    },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">My Classes</h1>
        <Link
          href="/dashboard/classes/new"
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="h-5 w-5" />
          <span>New Class</span>
        </Link>
      </div>

      {classes.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500 mb-4">No classes yet</p>
          <Link
            href="/dashboard/classes/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition inline-block"
          >
            Create Your First Class
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((classItem) => (
            <Link
              key={classItem.id}
              href={`/dashboard/classes/${classItem.id}`}
              className="bg-white rounded-lg shadow hover:shadow-lg transition p-6"
              style={{ borderLeft: `4px solid ${classItem.color || "#3B82F6"}` }}
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {classItem.name}
              </h3>
              <p className="text-gray-600 mt-1">{classItem.subject}</p>
              {classItem.grade && (
                <p className="text-sm text-gray-500 mt-2">
                  Grade {classItem.grade}
                </p>
              )}
              {classItem.period && (
                <p className="text-sm text-gray-500">Period {classItem.period}</p>
              )}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  {classItem._count.students} student
                  {classItem._count.students !== 1 ? "s" : ""}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
