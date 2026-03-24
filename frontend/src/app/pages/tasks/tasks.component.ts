import { Component, OnInit } from '@angular/core';
import { SocketsService } from 'src/app/global/services/sockets/sockets.service';
import { CommonModule } from '@angular/common';
import { TasksViewComponent } from './tasks-view/tasks-view.component';

@Component({
  standalone: true,
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css'],
  imports: [CommonModule, TasksViewComponent]
})
export class TasksComponent implements OnInit {

  constructor(private socketsService: SocketsService) { }

  ngOnInit(): void {
  }

}
