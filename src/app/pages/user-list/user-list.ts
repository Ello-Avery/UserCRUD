import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user-service';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationService } from '../../services/notifications';

@Component({
  selector: 'app-user-list',
  imports: [RouterModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private notificationService = inject(NotificationService);

  usersList = Object.values(this.userService.getAllUsers());

  deleteUser(id: string) {
    this.userService.deleteUser(id);
    this.notificationService.show('User deleted successfully!', 'success');

    this.usersList = Object.values(this.userService.getAllUsers());
  }
}
