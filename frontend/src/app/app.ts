import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  assignments: any[] = [];
  loading = true;
  message = '';
  error = '';
  editingId: string | null = null;

  form = {
    title: '',
    course: '',
    dueDate: '',
    description: '',
    status: 'Pending'
  };

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadAssignments();
  }

  loadAssignments() {
    this.loading = true;
    this.http.get<any[]>('/api/assignments', { withCredentials: true }).subscribe({
      next: data => {
        this.assignments = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: err => {
        this.error = err.status === 401
          ? 'Please log in to view your assignments.'
          : 'Unable to load assignments. Please try again.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  saveAssignment() {
    this.error = '';
    this.message = '';

    const request = this.editingId
      ? this.http.put('/api/assignments/' + this.editingId, this.form, { withCredentials: true })
      : this.http.post('/api/assignments', this.form, { withCredentials: true });

    request.subscribe({
      next: () => {
        this.message = this.editingId
          ? 'Assignment updated successfully!'
          : 'Assignment added successfully!';
        this.resetForm();
        this.loadAssignments();
      },
      error: err => {
        this.error = err.error?.message || 'Unable to save assignment.';
        this.cdr.markForCheck();
      }
    });
  }

  editAssignment(item: any) {
    this.editingId = item._id;
    this.form = {
      title: item.title,
      course: item.course,
      dueDate: new Date(item.dueDate).toISOString().split('T')[0],
      description: item.description || '',
      status: item.status || 'Pending'
    };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteAssignment(id: string) {
    if (!confirm('Are you sure you want to delete this assignment?')) return;

    this.http.delete('/api/assignments/' + id, { withCredentials: true }).subscribe({
      next: () => {
        this.message = 'Assignment deleted successfully.';
        this.loadAssignments();
      },
      error: () => {
        this.error = 'Unable to delete assignment.';
        this.cdr.markForCheck();
      }
    });
  }

  resetForm() {
    this.editingId = null;
    this.form = {
      title: '',
      course: '',
      dueDate: '',
      description: '',
      status: 'Pending'
    };
  }

  get completedCount() {
    return this.assignments.filter(a => a.status === 'Completed').length;
  }

  get pendingCount() {
    return this.assignments.filter(a => a.status === 'Pending').length;
  }
}
