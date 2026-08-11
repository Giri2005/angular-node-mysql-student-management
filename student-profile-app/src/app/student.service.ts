import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Student {
  id: number;
  name: string;
  department: string;
  year: number;
  college: string;
}

export interface StudentInput {
  name: string;
  department: string;
  year: number;
  college: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = 'http://localhost:3000/api/students';

  constructor(private http: HttpClient) {}

  // READ
  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  // CREATE
  addStudent(student: StudentInput): Observable<any> {
    return this.http.post(
      this.apiUrl,
      student
    );
  }

  // UPDATE
  updateStudent(
    id: number,
    student: StudentInput
  ): Observable<any> {

    return this.http.put(
      `${this.apiUrl}/${id}`,
      student
    );

  }

  // DELETE
  deleteStudent(id: number): Observable<any> {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}