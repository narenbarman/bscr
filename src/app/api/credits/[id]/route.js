import { NextResponse } from 'next/server';
import { statements } from '../../../../../lib/db';

export async function GET(request, { params }) {
  try {
    const { id } = params;
    // For now, just return credits for a customer, assuming id is customer_id
    const credits = statements.getCreditsByCustomer.all(id);
    return NextResponse.json(credits);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const { amount, description } = await request.json();
    statements.updateCredit.run(amount, description, id);
    return NextResponse.json({ message: 'Credit updated' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    statements.deleteCredit.run(id);
    return NextResponse.json({ message: 'Credit deleted' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}