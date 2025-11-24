import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import ClassForm from "@/components/classes/ClassForm";

export default async function NewClassPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Create New Class</h1>
        <p className="text-gray-600 mt-1">
          Add a new class to your teaching schedule.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <ClassForm teacherId={session.user.id} />
      </div>
    </div>
  );
}
