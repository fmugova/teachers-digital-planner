import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import LessonForm from "@/components/lessons/LessonForm";

export default async function NewLessonPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const classes = await prisma.class.findMany({
    where: { teacherId: session.user.id },
    select: { id: true, name: true, subject: true },
    orderBy: { name: "asc" },
  });

  if (classes.length === 0) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Plan New Lesson</h1>
          <p className="text-red-600 mt-2">
            You need to create a class before you can plan lessons.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Plan New Lesson</h1>
        <p className="text-gray-600 mt-1">
          Create a detailed lesson plan for your class.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <LessonForm classes={classes} />
      </div>
    </div>
  );
}
