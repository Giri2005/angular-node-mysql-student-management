import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  StudentService,
  Student,
  StudentInput
} from './student.service';


@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  students: Student[] = [];

  selectedStudentId: number | null = null;

  // Used for Add/Edit form
  formMode: 'add' | 'edit' = 'add';

  editingStudentId: number | null = null;

  formData: StudentInput = {
    name: '',
    department: '',
    year: 1,
    college: ''
  };


  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}


  ngOnInit(): void {

    this.loadStudents();

  }


  // ================================
  // READ
  // ================================

  loadStudents(): void {

    this.studentService
      .getStudents()
      .subscribe({

        next: (data: Student[]) => {

          console.log(
            'Students received:',
            data
          );

          this.students = data;

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error(
            'Failed to get students:',
            error
          );

        }

      });

  }


  // ================================
  // CREATE
  // ================================

  addStudent(): void {

    console.log(
      'Adding student:',
      this.formData
    );


    this.studentService
      .addStudent(this.formData)
      .subscribe({

        next: (response) => {

          console.log(
            'Student added:',
            response
          );


          alert(
            'Student added successfully!'
          );


          this.resetForm();

          this.loadStudents();

        },


        error: (error) => {

          console.error(
            'Failed to add student:',
            error
          );


          alert(
            'Failed to add student'
          );

        }

      });

  }


  // ================================
  // START EDIT
  // ================================

  startEdit(student: Student): void {

    this.formMode = 'edit';

    this.editingStudentId = student.id;


    this.formData = {

      name: student.name,

      department: student.department,

      year: student.year,

      college: student.college

    };


    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  }


  // ================================
  // UPDATE
  // ================================

  updateStudent(): void {

    if (
      this.editingStudentId === null
    ) {

      return;

    }


    this.studentService
      .updateStudent(
        this.editingStudentId,
        this.formData
      )
      .subscribe({

        next: (response) => {

          console.log(
            'Student updated:',
            response
          );


          alert(
            'Student updated successfully!'
          );


          this.resetForm();

          this.loadStudents();

        },


        error: (error) => {

          console.error(
            'Failed to update student:',
            error
          );


          alert(
            'Failed to update student'
          );

        }

      });

  }


  // ================================
  // DELETE
  // ================================

  deleteStudent(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this student?'
    );


    if (!confirmed) {

      return;

    }


    this.studentService
      .deleteStudent(id)
      .subscribe({

        next: (response) => {

          console.log(
            'Student deleted:',
            response
          );


          alert(
            'Student deleted successfully!'
          );


          this.loadStudents();

        },


        error: (error) => {

          console.error(
            'Failed to delete student:',
            error
          );


          alert(
            'Failed to delete student'
          );

        }

      });

  }


  // ================================
  // FORM RESET
  // ================================

  resetForm(): void {

    this.formMode = 'add';

    this.editingStudentId = null;


    this.formData = {

      name: '',

      department: '',

      year: 1,

      college: ''

    };

  }


  // ================================
  // PROFILE TOGGLE
  // ================================

  toggleProfile(id: number): void {

    if (
      this.selectedStudentId === id
    ) {

      this.selectedStudentId = null;

    } else {

      this.selectedStudentId = id;

    }

  }

}