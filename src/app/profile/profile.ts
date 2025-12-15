import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss'],
})
export class ProfileComponent {
  name = 'Pongsapak Promwungsri';
  gender = 'Male';
  age = '21';
  city = 'Chiang Mai';
  country = 'Thailand' ;
}