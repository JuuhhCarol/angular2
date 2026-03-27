import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ThePixeler');
  protected _date =signal(this.formatDate(new Date()));

  ngOnInit(){
    console.log(this.title());
  }

  formatDate(date:Date):string {
    return date.toISOString().split('T')[0
  }
}

