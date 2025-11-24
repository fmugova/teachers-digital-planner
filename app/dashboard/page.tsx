import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { BookOpen, Users, Calendar, ClipboardList } from "lucide-react";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    return <div>Please sign in to view your dashboard.</div>;
  }

  const [classCount, studentCount, lessonCount, assignmentCount] = await Promise.all([
    prisma.class.count({
      where: { teacherId: userId },
    }),
    prisma.student.count({
      where: {
        class: {
          teacherId: userId,
        },
      },
    }),
    prisma.lesson.count({
      where: {
        class: {
          teacherId: userId,
        },
      },
    }),
    prisma.assignment.count({
      where: {
        class: {
          teacherId: userId,
        },
      },
    }),
  ]);

  const recentClasses = await prisma.class.findMany({
    where: { teacherId: userId },
    take: 5,
    orderBy: { updatedAt: "desc" },
  });

  const stats = [
    {
      title: "Total Classes",
      value: classCount,
      icon: BookOpen,
      color: "bg-blue-500",
      href: "/dashboard/classes",
    },
    {
      title: "Total Students",
      value: studentCount,
      icon: Users,
      color: "bg-green-500",
      href: "/dashboard/students",
    },
    {
      title: "Lessons Planned",
      value: lessonCount,
      icon: Calendar,
      color: "bg-purple-500",
      href: "/dashboard/lessons",
    },
    {
      title: "Assignments",
      value: assignmentCount,
      icon: ClipboardList,
      color: "bg-orange-500",
      href: "/dashboard/assignments",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {session?.user?.name}!
        </h1>
        <p className="text-gray-600 mt-1">
          Here&apos;s what&apos;s happening with your classes today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.title}
              href={stat.href}
              className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Classes */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Recent Classes
          </h2>
        </div>
        <div className="p-6">
          {recentClasses.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No classes yet</p>
              <Link
                href="/dashboard/classes/new"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition inline-block"
              >
                Create Your First Class
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentClasses.map((classItem) => (
                <Link
                  key={classItem.id}
                  href={`/dashboard/classes/${classItem.id}`}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition"
                  style={{ borderLeftColor: classItem.color || "#3B82F6", borderLeftWidth: "4px" }}
                >
                  <h3 className="font-semibold text-gray-900">
                    {classItem.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {classItem.subject}
                  </p>
                  {classItem.period && (
                    <p className="text-xs text-gray-500 mt-2">
                      Period {classItem.period}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/dashboard/classes/new"
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-blue-500 hover:bg-blue-50 transition"
          >
            <BookOpen className="h-8 w-8 mx-auto text-gray-400 mb-2" />
            <p className="text-sm font-medium text-gray-700">Add New Class</p>
          </Link>
          <Link
            href="/dashboard/lessons/new"
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-blue-500 hover:bg-blue-50 transition"
          >
            <Calendar className="h-8 w-8 mx-auto text-gray-400 mb-2" />
            <p className="text-sm font-medium text-gray-700">Plan Lesson</p>
          </Link>
          <Link
            href="/dashboard/attendance"
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-blue-500 hover:bg-blue-50 transition"
          >
            <ClipboardList className="h-8 w-8 mx-auto text-gray-400 mb-2" />
            <p className="text-sm font-medium text-gray-700">Take Attendance</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
