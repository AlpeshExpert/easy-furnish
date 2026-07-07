import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import crypto from 'crypto';

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required.' }, { status: 400 });
    }

    const admin = await prisma.admin.findUnique({
      where: { email: email.toLowerCase() },
    });

    // To prevent user enumeration, we return a success response even if the user isn't found
    if (!admin) {
      console.log(`[PASSWORD RESET]: Reset requested for ${email}, but account does not exist.`);
      return NextResponse.json({
        message: 'If an account exists with this email, a reset link has been logged to the server console.'
      });
    }

    // Generate token
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour expiry

    // Delete old tokens for this user
    await prisma.passwordResetToken.deleteMany({
      where: { adminId: admin.id }
    });

    // Create the token in the database
    await prisma.passwordResetToken.create({
      data: {
        token,
        expiresAt,
        adminId: admin.id
      }
    });

    const origin = request.nextUrl.origin;
    const resetUrl = `${origin}/admin/reset-password?token=${token}`;

    console.log('\n========================================');
    console.log('📬  EASY FURNISH - ADMIN PASSWORD RESET REQUEST');
    console.log(`For Admin: ${admin.name} (${admin.email})`);
    console.log(`Click this link to reset your password:\n\n${resetUrl}\n`);
    console.log('Note: This link expires in 1 hour.');
    console.log('========================================\n');

    return NextResponse.json({
      message: 'If an account exists with this email, a reset link has been logged to the server console.'
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json({ error: 'An error occurred while requesting a password reset.' }, { status: 500 });
  }
}
