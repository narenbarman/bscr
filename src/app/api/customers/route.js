import { NextResponse } from 'next/server';
import { statements } from '../../../../lib/db';

export async function GET() {
  try {
    const customers = statements.getAllCustomers.all();
    return NextResponse.json(customers);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name, email, phone } = await request.json();
    const result = statements.insertCustomer.run(name, email, phone);
    return NextResponse.json({ id: result.lastInsertRowid }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}