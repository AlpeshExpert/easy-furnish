import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(request) {
  try {
    const { token, password } = await request.json();

    if (!token || !password) {
      return NextResponse.json({ error: 'Token and new password are required.' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters long.' }, { status: 400 });
    }

    // Find token in DB
    const resetToken = await prisma.passwordResetToken.findUnique({
      where: { token },
      include: { admin: true }
    });

    if (!resetToken) {
      return NextResponse.json({ error: 'Invalid or expired password reset token.' }, { status: 400 });
    }

    // Check expiration
    if (resetToken.expiresAt < new Date()) {
      // Clean up the expired token
      await prisma.passwordResetToken.delete({
        where: { id: resetToken.id }
      });
      return NextResponse.json({ error: 'This password reset token has expired.' }, { status: 400 });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update password
    await prisma.admin.update({
      where: { id: resetToken.adminId },
      data: { password: hashedPassword }
    });

    // Clean up reset tokens for this admin
    await prisma.passwordResetToken.deleteMany({
      where: { adminId: resetToken.adminId }
    });

    return NextResponse.json({ message: 'Your password has been successfully reset. You can now log in.' });
  } catch (error) {
    console.error('Reset password error:', error);
    return NextResponse.json({ error: 'An error occurred while resetting your password.' }, { status: 500 });
  }
}
