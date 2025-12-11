import { Injectable } from '@angular/core';
import { Student } from '../models/student';
import { BehaviorSubject,Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private studentsSubject = new BehaviorSubject<Student[]>([
    {
      id: 1,
      name: 'Aryan Raj',
      class: 'Class 9',
      gender: 'Male',
      hasHobby: true,
      hobby: 'Cricket',
      favoriteSubject: 'Mathematics'
    },
    {
      id: 2,
      name: 'Aman Kumar',
      class: 'Class 7',
      gender: 'Male',
      hasHobby: false,
      hobby: '',
      favoriteSubject: 'Science'
    }
  ]);

  students$: Observable<Student[]> = this.studentsSubject.asObservable();

  constructor() { }

  getStudents(): Student[] {
    return this.studentsSubject.value;
  }

  addStudent(student: Student): void {
    const currentStudents = this.studentsSubject.value;
    student.id = currentStudents.length > 0 
      ? Math.max(...currentStudents.map(s => s.id)) + 1 
      : 1;
    this.studentsSubject.next([...currentStudents, student]);
  }

  getNextId(): number {
    const students = this.studentsSubject.value;
    return students.length > 0 
      ? Math.max(...students.map(s => s.id)) + 1 
      : 1;
  }

}
