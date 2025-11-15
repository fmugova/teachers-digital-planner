# Teachers Digital Planner

A comprehensive digital planner built with Next.js, Prisma, and NextAuth to help teachers manage their classes, students, lessons, attendance, and grades all in one place.

## Features

- **Authentication**: Secure login and registration with NextAuth.js and bcrypt password hashing
- **Class Management**: Create and organize multiple classes with customizable colors and details
- **Student Roster**: Manage student information and track enrollment
- **Lesson Planning**: Plan and organize lessons with objectives, materials, and homework
- **Attendance Tracking**: Take and track student attendance for each lesson
- **Grade Book**: Record and manage assignments and student grades
- **Behavior Tracking**: Log positive and negative student behaviors
- **Dashboard Analytics**: View statistics and insights about your classes

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL (can be configured for other databases)
- **Authentication**: NextAuth.js v5 with Prisma Adapter
- **UI Components**: Lucide React icons
- **State Management**: Zustand (for client-side state)
- **Date Handling**: date-fns
- **Charts**: Recharts
- **Data Import**: PapaParse (for CSV imports)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (or use a cloud provider like Supabase, Neon, or Railway)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd teachers-digital-planner
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and configure:
- `DATABASE_URL`: Your PostgreSQL connection string
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `NEXTAUTH_URL`: Your app URL (http://localhost:3000 for development)
- `ANTHROPIC_API_KEY`: (Optional) For AI features

4. Set up the database:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Database Schema

The application uses the following main models:

- **User**: Teacher accounts with authentication
- **Class**: Individual classes taught by teachers
- **Student**: Student information and enrollment
- **Lesson**: Lesson plans and scheduling
- **Attendance**: Daily attendance records
- **Assignment**: Homework and assessments
- **Grade**: Student grades for assignments
- **Behavior**: Behavior tracking logs

## Project Structure

```
teachers-digital-planner/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/            # React components
│   ├── dashboard/         # Dashboard-specific components
│   └── providers/         # Context providers
├── lib/                   # Utility libraries
│   ├── auth.ts           # NextAuth configuration
│   └── prisma.ts         # Prisma client
├── prisma/               # Database schema and migrations
│   └── schema.prisma     # Prisma schema
└── public/               # Static assets
```

## Development

### Running Prisma Studio

To visually explore and edit your database:
```bash
npx prisma studio
```

### Database Migrations

Create a new migration after schema changes:
```bash
npx prisma migrate dev --name description_of_changes
```

### Type Generation

Regenerate Prisma types:
```bash
npx prisma generate
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Database Setup

For production, use a managed PostgreSQL service:
- [Supabase](https://supabase.com)
- [Neon](https://neon.tech)
- [Railway](https://railway.app)
- [PlanetScale](https://planetscale.com)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.

## Roadmap

- [ ] Class creation and editing
- [ ] Student import from CSV
- [ ] Bulk attendance taking
- [ ] Grade calculation and reporting
- [ ] Parent/guardian portal
- [ ] Mobile app
- [ ] AI-powered lesson planning with Anthropic Claude
- [ ] Email notifications
- [ ] Calendar integration
- [ ] Export reports to PDF

## Support

For issues and questions, please open an issue on GitHub.
