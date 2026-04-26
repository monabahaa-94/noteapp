import { Component, inject, model, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DialogData } from '../../interfaces/dialogdata.interface';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { FormControl, FormsModule, Validators, ReactiveFormsModule, FormGroup, FormBuilder } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import { NoteService } from '../../services/note.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dialoge',
  imports: [MatButtonModule, FormsModule, MatInputModule, MatFormFieldModule, ReactiveFormsModule],
  templateUrl: './dialoge.component.html',
  styleUrl: './dialoge.component.css'
})
export class DialogeComponent  {
  private readonly fb=inject(FormBuilder)
  private readonly noteService = inject(NoteService)
   readonly data = inject<DialogData | null>(MAT_DIALOG_DATA, { optional: true });
readonly dialogRef = inject(MatDialogRef<DialogeComponent>);
   
   noteform!: FormGroup; // لاحظي إننا مش بنبني الفورم هنا

  ngOnInit(): void {
    // 🧠 هنا بنبني الفورم بعد ما data تكون جاهزة
    this.noteform = this.fb.group({
      title: [this.data?.title || '', Validators.required],
      content: [this.data?.content || '', Validators.required],
    });
  }
  

  

  submitform():void{
    if (this.data?.['_id']) {
  this.noteService.getupdatenote(this.data!._id, this.noteform.value).subscribe({
    next: (res) => {
      console.log('Note updated:', res);
      Swal.fire('Updated!', 'Your note has been updated.', 'success');
      this.dialogRef.close({
        noteId: this.data!._id,
        ...this.noteform.value,
      });
    },
    error: (err) => console.log(err),
  });
} 
else {
  // هنا حالة الإضافة
  this.noteService.getaddnote(this.noteform.value).subscribe({
    next: (res) => {
      console.log('Note added:', res);
      Swal.fire('Added!', 'Your note has been added.', 'success');
      this.dialogRef.close();
    },
    error: (err) => console.log(err),
  });
}

}
}
