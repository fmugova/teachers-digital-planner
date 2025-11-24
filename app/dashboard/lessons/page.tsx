import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, Calendar, Clock } from "lucide-react";

export default async function LessonsPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  if (!userId) {
    redirect("/auth/signin");
  }

  const lessons = await prisma.lesson.findMany({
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
    },
    orderBy: { date: "desc" },
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingLessons = lessons.filter((l) => {
    const lessonDate = new Date(l.date);
    lessonDate.setHours(0, 0, 0, 0);
    return lessonDate >= today;
  });

  const pastLessons = lessons.filter((l) => {
    const lessonDate = new Date(l.date);
    lessonDate.setHours(0, 0, 0, 0);
    return lessonDate < today;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Lesson Plans</h1>
          <p className="text-gray-600 mt-1">
            Organize and manage your lesson plans
          </p>
        </div>
        <Link
          href="/dashboard/lessons/new"
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="h-5 w-5" />
          <span>New Lesson</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600">Total Lessons</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {lessons.length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600">Upcoming</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {upcomingLessons.length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm text-gray-600">Completed</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {pastLessons.length}
          </p>
        </div>
      </div>

      {/* Upcoming Lessons */}
      {upcomingLessons.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Upcoming Lessons
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {upcomingLessons.map((lesson) => (
              <Link
                key={lesson.id}
                href={`/dashboard/lessons/${lesson.id}`}
                className="block border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition"
                style={{
                  borderLeft: `4px solid ${lesson.class.color || "#3B82F6"}`,
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {lesson.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {lesson.class.name} - {lesson.class.subject}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(lesson.date).toLocaleDateString()}
                      </span>
                      {lesson.startTime && (
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {lesson.startTime}
                          {lesson.endTime && ` - ${lesson.endTime}`}
                        </span>
                      )}
                    </div>
                    {lesson.description && (
                      <p className="text-sm text-gray-700 mt-2">
                        {lesson.description}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Past Lessons */}
      {pastLessons.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Past Lessons
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {pastLessons.slice(0, 10).map((lesson) => (
              <Link
                key={lesson.id}
                href={`/dashboard/lessons/${lesson.id}`}
                className="block border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition opacity-75"
                style={{
                  borderLeft: `4px solid ${lesson.class.color || "#3B82F6"}`,
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {lesson.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {lesson.class.name} - {lesson.class.subject}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(lesson.date).toLocaleDateString()}
                      </span>
                      {lesson.startTime && (
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {lesson.startTime}
                          {lesson.endTime && ` - ${lesson.endTime}`}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {lessons.length === 0 && (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-500 mb-4">No lessons planned yet</p>
          <Link
            href="/dashboard/lessons/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition inline-block"
          >
            Plan Your First Lesson
          </Link>
        </div>
      )}
    </div>
  );
}
