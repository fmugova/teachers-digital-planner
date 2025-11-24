import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import {
  BookOpen,
  Users,
  Calendar,
  ClipboardCheck,
  TrendingUp,
  Award,
  BarChart3,
  CheckCircle,
} from "lucide-react";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  const features = [
    {
      icon: BookOpen,
      title: "Class Management",
      description:
        "Organize multiple classes with custom subjects, periods, and color coding for easy identification.",
      color: "blue",
    },
    {
      icon: Users,
      title: "Student Rosters",
      description:
        "Maintain comprehensive student profiles with contact information and academic records.",
      color: "green",
    },
    {
      icon: Calendar,
      title: "Lesson Planning",
      description:
        "Create detailed lesson plans with objectives, materials, and homework assignments.",
      color: "purple",
    },
    {
      icon: ClipboardCheck,
      title: "Attendance Tracking",
      description:
        "Record daily attendance with visual reports and automated statistics for each student.",
      color: "orange",
    },
    {
      icon: TrendingUp,
      title: "Grade Book",
      description:
        "Track assignments and grades with automatic average calculations and performance analytics.",
      color: "pink",
    },
    {
      icon: Award,
      title: "Performance Insights",
      description:
        "View comprehensive dashboards with class statistics and student progress reports.",
      color: "indigo",
    },
  ];

  const benefits = [
    "Save time with centralized class management",
    "Access your data from anywhere with cloud sync",
    "Track student progress with detailed analytics",
    "Streamline communication and planning",
    "Professional and intuitive interface",
    "Secure and private data storage",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <div className="inline-block">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-xl shadow-lg">
                <BookOpen className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Teacher&apos;s Digital Planner
              </h1>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
            The all-in-one platform for modern educators to manage classes,
            track student progress, and streamline teaching workflows.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/auth/signup"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-semibold rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-200"
            >
              Get Started Free
            </Link>
            <Link
              href="/auth/signin"
              className="px-8 py-4 bg-white text-blue-600 text-lg font-semibold border-2 border-blue-600 rounded-xl hover:bg-blue-50 hover:shadow-lg transition-all duration-200"
            >
              Sign In
            </Link>
          </div>

          <div className="pt-8 flex items-center justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Free forever</span>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-24 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Teach Effectively
            </h2>
            <p className="text-xl text-gray-600">
              Powerful features designed specifically for educators
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              const colorClasses = {
                blue: "from-blue-500 to-blue-600",
                green: "from-green-500 to-green-600",
                purple: "from-purple-500 to-purple-600",
                orange: "from-orange-500 to-orange-600",
                pink: "from-pink-500 to-pink-600",
                indigo: "from-indigo-500 to-indigo-600",
              };

              return (
                <div
                  key={feature.title}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 group hover:scale-105"
                >
                  <div
                    className={`inline-block p-4 rounded-xl bg-gradient-to-br ${
                      colorClasses[feature.color as keyof typeof colorClasses]
                    } mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-24 max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Teachers Love Our Platform
              </h2>
              <p className="text-xl text-gray-600">
                Join thousands of educators who have simplified their workflow
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 p-2 rounded-lg">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <p className="text-lg text-gray-700 pt-1">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-24 max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-2xl p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Built for Scale</h2>
              <p className="text-xl opacity-90">
                Designed to handle everything from small classrooms to entire
                schools
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold mb-2">∞</div>
                <p className="text-xl opacity-90">Unlimited Classes</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">∞</div>
                <p className="text-xl opacity-90">Unlimited Students</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">100%</div>
                <p className="text-xl opacity-90">Free Forever</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl shadow-xl p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Teaching?
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Join today and start organizing your classes in minutes
            </p>
            <Link
              href="/auth/signup"
              className="inline-block px-12 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xl font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-200"
            >
              Create Your Free Account
            </Link>
            <p className="text-sm text-gray-600 mt-6">
              Already have an account?{" "}
              <Link href="/auth/signin" className="text-blue-600 font-semibold hover:underline">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 text-center text-gray-600 pb-8">
          <p className="text-sm">
            © 2024 Teacher&apos;s Digital Planner. Built with Next.js, Prisma, and NextAuth.
          </p>
          <p className="text-sm mt-2">
            Empowering educators with modern digital tools
          </p>
        </div>
      </div>
    </div>
  );
}
