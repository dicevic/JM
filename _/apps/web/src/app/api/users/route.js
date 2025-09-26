import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get all users with their roles
export async function GET(request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if current user is admin
    const currentUserRole = await sql`
      SELECT role FROM user_roles WHERE user_email = ${session.user.email}
    `;
    
    if (!currentUserRole[0] || currentUserRole[0].role !== 'admin') {
      return Response.json({ error: "Admin access required" }, { status: 403 });
    }

    // Get all users with their roles
    const users = await sql`
      SELECT 
        au.id,
        au.email,
        au.name,
        ur.role,
        ur.active,
        ur.created_at,
        ur.created_by
      FROM auth_users au
      LEFT JOIN user_roles ur ON au.email = ur.user_email
      ORDER BY au.email
    `;

    return Response.json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Create new user role
export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if current user is admin
    const currentUserRole = await sql`
      SELECT role FROM user_roles WHERE user_email = ${session.user.email}
    `;
    
    if (!currentUserRole[0] || currentUserRole[0].role !== 'admin') {
      return Response.json({ error: "Admin access required" }, { status: 403 });
    }

    const body = await request.json();
    const { email, role = 'user' } = body;

    if (!email) {
      return Response.json({ error: "Email is required" }, { status: 400 });
    }

    // Check if role already exists
    const existingRole = await sql`
      SELECT id FROM user_roles WHERE user_email = ${email}
    `;

    if (existingRole.length > 0) {
      return Response.json({ error: "User role already exists" }, { status: 409 });
    }

    // Create new user role
    const newRole = await sql`
      INSERT INTO user_roles (user_email, role, created_by)
      VALUES (${email}, ${role}, ${session.user.email})
      RETURNING *
    `;

    return Response.json({ 
      message: "User role created successfully",
      userRole: newRole[0]
    });
  } catch (error) {
    console.error('Error creating user role:', error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}