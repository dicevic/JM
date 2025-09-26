import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Update user role
export async function PUT(request, { params }) {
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

    const { id } = params;
    const body = await request.json();
    const { role, active } = body;

    // Build dynamic update query
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (role !== undefined) {
      updates.push(`role = $${paramCount}`);
      values.push(role);
      paramCount++;
    }

    if (active !== undefined) {
      updates.push(`active = $${paramCount}`);
      values.push(active);
      paramCount++;
    }

    if (updates.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    // Add ID to values array
    values.push(id);

    const updateQuery = `
      UPDATE user_roles 
      SET ${updates.join(', ')} 
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await sql(updateQuery, values);

    if (result.length === 0) {
      return Response.json({ error: "User role not found" }, { status: 404 });
    }

    return Response.json({ 
      message: "User role updated successfully",
      userRole: result[0]
    });
  } catch (error) {
    console.error('Error updating user role:', error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Delete user role
export async function DELETE(request, { params }) {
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

    const { id } = params;

    // Prevent admin from deleting their own role
    const targetRole = await sql`
      SELECT user_email FROM user_roles WHERE id = ${id}
    `;

    if (targetRole[0] && targetRole[0].user_email === session.user.email) {
      return Response.json({ error: "Cannot delete your own admin role" }, { status: 400 });
    }

    const result = await sql`
      DELETE FROM user_roles WHERE id = ${id}
      RETURNING *
    `;

    if (result.length === 0) {
      return Response.json({ error: "User role not found" }, { status: 404 });
    }

    return Response.json({ 
      message: "User role deleted successfully",
      deletedRole: result[0]
    });
  } catch (error) {
    console.error('Error deleting user role:', error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}