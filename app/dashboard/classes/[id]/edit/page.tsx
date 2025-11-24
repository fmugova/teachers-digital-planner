import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import ClassForm from "@/components/classes/ClassForm";

interface EditClassPageProps {
  params: {
    id: string;
  };
}

export default async function EditClassPage({ params }: EditClassPageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const classData = await prisma.class.findFirst({
    where: {
      id: params.id,
      teacherId: session.user.id,
    },
  });

  if (!classData) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Edit Class</h1>
        <p className="text-gray-600 mt-1">
          Update the details for {classData.name}.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <ClassForm teacherId={session.user.id} initialData={classData} />
      </div>
    </div>
  );
}
