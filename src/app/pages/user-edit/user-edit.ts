import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user-service';
import { User } from '../../Interfaces/user';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../services/notifications';

@Component({
  selector: 'app-user-edit',
  imports: [RouterModule, FormsModule],
  templateUrl: './user-edit.html',
  styleUrl: './user-edit.css',
})
export class UserEdit {
  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private notificationService = inject(NotificationService);

  userId: string | null = null;
  editUser: Omit<User, 'id'> = { name: '', age: 0 };

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('id');

    if (this.userId) {
      const user = this.userService.getUser(this.userId);

      if (user) {
        this.editUser = { name: user.name, age: user.age };
      }
    }
  }

  isFormValid(): boolean {
    return this.editUser.name.trim() !== '' && this.editUser.age > 0;
  }

  updateUser(): void {
    if (this.userId) {
      this.userService.updateUser(this.userId, this.editUser);
      this.notificationService.show('User updated successfully!', 'success');
      this.router.navigate(['/users']);
    }
  }

  return(): void {
    this.router.navigate(['/users']);
  }
}
