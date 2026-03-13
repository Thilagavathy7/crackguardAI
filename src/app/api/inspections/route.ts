import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Inspection from '@/models/Inspection';
import jwt from 'jsonwebtoken';

const verifyToken = (request: NextRequest) => {
  const token = request.headers.get('authorization')?.split(' ')[1];
  if (!token) return null;
  
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as any;
  } catch {
    return null;
  }
};

export async function POST(request: NextRequest) {
  try {
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    await connectDB();
    const body = await request.json();
    
    // Validate severity field
    if (body.severity && !['none', 'low', 'medium', 'high', 'critical'].includes(body.severity)) {
      return NextResponse.json({ error: 'Invalid severity value' }, { status: 400 });
    }
    
    const inspection = await Inspection.create({
      ...body,
      userId: decoded.userId,
    });
    
    return NextResponse.json(inspection, { status: 201 });
  } catch (error: any) {
    console.error('Inspection creation error:', error);
    return NextResponse.json({ error: 'Failed to create: ' + error.message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    await connectDB();
    const inspections = await Inspection.find({ userId: decoded.userId })
      .sort({ createdAt: -1 });
    
    return NextResponse.json(inspections);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    await connectDB();
    const { id, ...updateData } = await request.json();
    
    const inspection = await Inspection.findOneAndUpdate(
      { _id: id, userId: decoded.userId },
      { ...updateData, updatedAt: new Date() },
      { new: true }
    );
    
    if (!inspection) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json(inspection);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const inspection = await Inspection.findOneAndDelete({
      _id: id,
      userId: decoded.userId,
    });
    
    if (!inspection) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'Deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}