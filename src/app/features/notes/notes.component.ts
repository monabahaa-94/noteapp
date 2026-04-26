import { AuthService } from './../../core/services/auth.service';
import { Component, inject, OnInit } from '@angular/core';
import { SideNavbarComponent } from "../../core/components/side-navbar/side-navbar.component";
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatSelectModule} from '@angular/material/select';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';

import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { DialogeComponent } from '../../core/components/dialoge/dialoge.component';
import { DialogData } from '../../core/interfaces/dialogdata.interface';
import { NoteService } from '../../core/services/note.service';
import { DatePipe } from '@angular/common';
import Swal from 'sweetalert2'
import { SearchPipe } from '../../core/pipe/search-pipe';


@Component({
  selector: 'app-notes',
  imports: [SideNavbarComponent, MatButtonModule, MatCardModule, FormsModule, DatePipe, MatInputModule,SearchPipe],
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.css'
})
export class NotesComponent implements OnInit{
  readonly dialog = inject(MatDialog);
  private readonly noteService= inject(NoteService)
  private readonly fb=inject(FormBuilder)
  
  usernotes:DialogData[]=[]
  searchinput:string=''

  updatenoteform:FormGroup=this.fb.group({
    title:[null,[Validators.required]],
    content:[null,[Validators.required]],  
  })

  ngOnInit(): void {
      this.showusernotes()
  }

  addnote(): void {
    const dialogRef = this.dialog.open(DialogeComponent, {
      width:'600px',
      
   
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.showusernotes()
      
    });
  } 

  

  showusernotes():void{
    this.noteService.getusernotes().subscribe({
        next:(res)=>{
          console.log(res);
          this.usernotes=res.notes
        },
        error:(err)=>{
          console.log(err);
          
        }
      })
  }

  deleteanote(noteid:string,noteindex:number):void{
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    }).then(()=>{
      this.noteService.getdeletenote(noteid).subscribe({
      next:(res)=>{
        console.log(res);
        this.usernotes.splice(noteindex,1)  //delete one item from usernotes
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
    })
  }
});
  }

  updatenote(note:DialogData,noteindex:number):void{
    // نحط قيم النوت الحالية في الفورم
  this.updatenoteform.patchValue({
    title: note.title,
    content: note.content

  });

  // نفتح Dialog لتعديل النوت (ممكن نفس Dialog بتاع الإضافة)
  const dialogRef = this.dialog.open(DialogeComponent, {
    width: '600px',
    data: {
      title: note.title,
      content: note.content,
      _id: note._id, 
    }
  });

  dialogRef.afterClosed().subscribe((result) => {
    if (result) {
      // نحدث النوت في السيرفر
      this.noteService.getupdatenote(result.noteId, result).subscribe({
        next: (res) => {
          console.log('Note updated:', res);
          // نحدثها في الـ array الحالي
          this.usernotes[noteindex] = res.note;
          Swal.fire('Updated!', 'Your note has been updated.', 'success');
        },
        error: (err) => console.log(err)
      });
    }
  });
  }
}
