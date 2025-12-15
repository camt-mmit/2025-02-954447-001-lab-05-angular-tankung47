import { Routes } from '@angular/router';
import { HelloWorld } from './hello-world/hello-world';
import { ProfileComponent } from './profile/profile';
import { FriendComponent } from './friend/friend';
import { StatusComponent } from './status/status';

export const routes: Routes = [
  { path: '', redirectTo: 'profile', pathMatch: 'full' },
{ path: 'hello-world', component: HelloWorld },
  { path: 'profile', component: ProfileComponent },
  { path: 'friend', component: FriendComponent },
  { path: 'status', component: StatusComponent },
];
