import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Blog } from '../../models/blog';
import { ShortTextPipe } from '../../pipes/short-text-pipe';
import { BlogService } from '../../services/blog';

@Component({
  selector: 'app-blogs',
  imports: [CommonModule, ReactiveFormsModule, ShortTextPipe],
  templateUrl: './blogs.html',
  styleUrl: './blogs.css',
})
export class Blogs implements OnInit {
  private fb = inject(FormBuilder);
  private storageKey = 'studentBlogs';

  blogs: Blog[] = [];
  loading = true;
  editMode = false;
  editBlogId: number | undefined;

  blogForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    body: ['', [Validators.required, Validators.minLength(20)]],
  });

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.loadBlogs();
  }

  loadBlogs(): void {
    const savedBlogs = localStorage.getItem(this.storageKey);

    if (savedBlogs) {
      this.blogs = JSON.parse(savedBlogs);
      this.loading = false;
      return;
    }

    this.blogService.getBlogs().subscribe({
      next: (data) => {
        this.blogs = data.slice(0, 8);
        this.saveBlogs();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  submitBlog(): void {
    if (this.blogForm.invalid) {
      this.blogForm.markAllAsTouched();
      return;
    }

    const blogData: Blog = {
      id: this.editBlogId,
      userId: 1,
      title: this.blogForm.value.title || '',
      body: this.blogForm.value.body || '',
    };

    if (this.editMode) {
      this.updateBlogInList(blogData);

      this.blogService.updateBlog(blogData).subscribe({
        error: () => {
          this.updateBlogInList(blogData);
        },
      });
    } else {
      this.blogService.addBlog(blogData).subscribe((newBlog) => {
        this.blogs.unshift({ ...newBlog, id: Date.now() });
        this.saveBlogs();
        this.resetForm();
      });
    }
  }

  editBlog(blog: Blog): void {
    this.editMode = true;
    this.editBlogId = blog.id;
    this.blogForm.patchValue({
      title: blog.title,
      body: blog.body,
    });
  }

  deleteBlog(id: number | undefined): void {
    if (!id) {
      return;
    }

    this.blogService.deleteBlog(id).subscribe(() => {
      this.blogs = this.blogs.filter((blog) => blog.id !== id);
      this.saveBlogs();
    });
  }

  resetForm(): void {
    this.editMode = false;
    this.editBlogId = undefined;
    this.blogForm.reset();
  }

  saveBlogs(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.blogs));
  }

  updateBlogInList(blogData: Blog): void {
    this.blogs = this.blogs.map((blog) => (blog.id === blogData.id ? blogData : blog));
    this.saveBlogs();
    this.resetForm();
  }
}
