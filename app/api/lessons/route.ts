import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await request.json();

    // Verify the class belongs to the user
    const classData = await prisma.class.findFirst({
      where: {
        id: data.classId,
        teacherId: session.user.id,
      },
    });

    if (!classData) {
      return NextResponse.json(
        { error: "Class not found or unauthorized" },
        { status: 404 }
      );
    }

    const lesson = await prisma.lesson.create({
      data: {
        title: data.title,
        description: data.description || null,
        date: new Date(data.date),
        startTime: data.startTime || null,
        endTime: data.endTime || null,
        objectives: data.objectives || null,
        materials: data.materials || null,
        homework: data.homework || null,
        notes: data.notes || null,
        classId: data.classId,
      },
    });

    return NextResponse.json(lesson);
  } catch (error) {
    console.error("Error creating lesson:", error);
    return NextResponse.json(
      { error: "Failed to create lesson" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const lessons = await prisma.lesson.findMany({
      where: {
        class: {
          teacherId: session.user.id,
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

    return NextResponse.json(lessons);
  } catch (error) {
    console.error("Error fetching lessons:", error);
    return NextResponse.json(
      { error: "Failed to fetch lessons" },
      { status: 500 }
    );
  }
}
