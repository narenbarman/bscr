import { NextResponse } from 'next/server';
import { statements } from '../../../../lib/db';

export async function GET() {
  try {
    const credits = statements.getAllCredits.all();
    return NextResponse.json(credits);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { customer_id, amount, description, type = 'credit' } = await request.json();
    const result = statements.insertCredit.run(customer_id, amount, description, type);
    return NextResponse.json({ id: result.lastInsertRowid }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}