import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-friend',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './friend.html',
  styleUrls: ['./friend.scss'],
})
export class FriendComponent {
 
  f1 = {name: 'Mr. Sirithep ',sername: 'Puk-im' , nickname: 'Mheepooh' , 
  link1: 'https://camt-mmit.github.io/2025-02-954447-001-lab-02-dom-Rinriku69/',
  link2: 'https://camt-mmit.github.io/2025-02-954447-001-lab-04-typescript-Rinriku69/' 
}



  f2 ={ name: 'Mr. Nantapop',sername: 'Yuanjai' , nickname: 'View' ,
  link1: 'https://camt-mmit.github.io/2025-02-954447-001-lab-02-dom-iviieww/',
  link2: 'https://camt-mmit.github.io/2025-02-954447-001-lab-04-typescript-iviieww/' }
}