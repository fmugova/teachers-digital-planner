import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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
      return NextResponse.json({ error: "Class not found" }, { status: 404 });
    }

    return NextResponse.json(classData);
  } catch (error) {
    console.error("Error fetching class:", error);
    return NextResponse.json(
      { error: "Failed to fetch class" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await request.json();

    const classData = await prisma.class.updateMany({
      where: {
        id: params.id,
        teacherId: session.user.id,
      },
      data: {
        name: data.name,
        subject: data.subject,
        grade: data.grade || null,
        period: data.period || null,
        schoolYear: data.schoolYear,
        color: data.color || "#3B82F6",
        description: data.description || null,
      },
    });

    if (classData.count === 0) {
      return NextResponse.json({ error: "Class not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating class:", error);
    return NextResponse.json(
      { error: "Failed to update class" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const classData = await prisma.class.deleteMany({
      where: {
        id: params.id,
        teacherId: session.user.id,
      },
    });

    if (classData.count === 0) {
      return NextResponse.json({ error: "Class not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting class:", error);
    return NextResponse.json(
      { error: "Failed to delete class" },
      { status: 500 }
    );
  }
}
