import { CreateProjectForm } from '@/components/forms/create-project-form';

export default function NewProjectPage() {
  return (
    <div className='space-y-4'>
      <h1 className='text-3xl font-semibold'>Create New Project</h1>
      <p className='text-[#556154]'>Input site details and generate a feasible concept quickly.</p>
      <CreateProjectForm />
    </div>
  );
}
