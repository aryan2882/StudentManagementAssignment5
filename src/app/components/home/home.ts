import { CommonModule } from '@angular/common';
import { Component,OnInit } from '@angular/core';
import { DisplayHobbyPipe } from '../../pipes/display-hobby-pipe';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';
@Component({
  selector: 'app-home',
  imports: [CommonModule,DisplayHobbyPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{
  students: Student[] = [];

  constructor(private studentService: StudentService) { }

  ngOnInit(): void {
    this.studentService.students$.subscribe(students => {
      this.students = students;
    });
  }
}
