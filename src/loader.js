import { store } from './redux/store';

export async function studentLoader({ params }) {
  const student = store.getState().students.students.find(s => s.id.toString() === params.id);
  if (!student) throw new Response('Not Found', { status: 404 });
  return student;
}