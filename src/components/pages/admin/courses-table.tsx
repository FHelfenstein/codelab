'use client';

import { columns } from '../../ui/data-table/courses/columns';
import { DataTable } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import { useMemo, useState } from 'react';

interface CoursesTableProps {
  courses: CourseWithTagsAndModules[];
}

export const CoursesTable = ({ courses }: CoursesTableProps) => {
  const [search, setSearch] = useState('');

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const lowerSearch = search.toLocaleLowerCase();

      const titleMatch = course.title.includes(lowerSearch);
      const tagsMatch = course.tags.some(tag =>
        tag.name.toLocaleLowerCase().includes(lowerSearch),
      );

      return titleMatch || tagsMatch;
    });
  }, [courses, search]);

  return (
    <>
      <Input
        className='max-w-[400px]'
        placeholder='Pesquisar cursos'
        value={search}
        onChange={({ target }) => setSearch(target.value)}
      />

      <DataTable columns={columns} data={filteredCourses} />
    </>
  );
};
