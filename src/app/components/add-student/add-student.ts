import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Component ,OnInit} from '@angular/core';
import { FormBuilder,FormGroup,Validators,ReactiveFormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';


@Component({
  selector: 'app-add-student',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css',
})
export class AddStudent implements OnInit {
  studentForm!: FormGroup;
  classes: string[] = ['Class 6', 'Class 7', 'Class 8', 'Class 9'];
  subjects: string[] = [
    'Mathematics',
    'Science',
    'English',
    'Hindi',
    'Social Studies',
    'Computer Science'
  ];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.studentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(5)]],
      class: ['', Validators.required],
      gender: ['', Validators.required],
      hasHobby: [false],
      hobby: [''],
      favoriteSubject: ['']
    });

    // Subscribe to hasHobby changes
    this.studentForm.get('hasHobby')?.valueChanges.subscribe(hasHobby => {
      if (!hasHobby) {
        this.studentForm.patchValue({ hobby: '' });
      }
    });
  }

  get name() {
    return this.studentForm.get('name');
  }

  get class() {
    return this.studentForm.get('class');
  }

  get gender() {
    return this.studentForm.get('gender');
  }

  get hasHobby() {
    return this.studentForm.get('hasHobby');
  }

  get hobby() {
    return this.studentForm.get('hobby');
  }

  getClassMessage(): string | null {
    const selectedClass = this.class?.value;
    if (!selectedClass) return null;

    if (selectedClass === 'Class 9') {
      return 'You will appear in board exams soon. All the Best !!';
    } else if (selectedClass === 'Class 6') {
      return 'Welcome to middle school!';
    } else {
      return 'Education and hobby go hand in hand!';
    }
  }

  getClassMessageType(): string {
    const selectedClass = this.class?.value;
    if (selectedClass === 'Class 9') return 'warning';
    if (selectedClass === 'Class 6') return 'info';
    return 'success';
  }

  onSubmit(): void {
    if (this.studentForm.valid) {
      const student: Student = {
        id: 0, // Will be set by service
        ...this.studentForm.value
      };

      this.studentService.addStudent(student);
      this.router.navigate(['/home']);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.studentForm.controls).forEach(key => {
        this.studentForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/home']);
  }
}
