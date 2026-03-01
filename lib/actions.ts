'use server';
import { neon } from '@neondatabase/serverless';

export async function getData() {
  const sql = neon(process.env.DATABASE_URL!);
  const data = await sql`select * from templates`;
  return data;
}

export async function getTemplate(title: string) {
  const sql = neon(process.env.DATABASE_URL!);
  const data = await sql`select * from templates where title = ${title}`;
  return data[0];
}
