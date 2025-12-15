import { Component } from '@angular/core';

@Component({
  selector: 'app-status',
  templateUrl: './status.html',
  styleUrls: ['./status.scss'],
})
export class StatusComponent {
  today = new Date();
  navigator = window.navigator;
}
