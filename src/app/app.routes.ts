import { Routes } from '@angular/router';
import { UserList } from './pages/user-list/user-list';
import { UserNew } from './pages/user-new/user-new';
import { UserEdit } from './pages/user-edit/user-edit';

export const routes: Routes = [
  {
    path: 'users',
    component: UserList,
  },
  {
    path: 'users/new',
    component: UserNew,
  },
  {
    path: 'users/:id/edit',
    component: UserEdit,
  },
  {
    path: '',
    redirectTo: '/users',
    pathMatch: 'full',
  },
];
