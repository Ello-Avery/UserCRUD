import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user-service';
import { User } from '../../Interfaces/user';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../services/notifications';

@Component({
  selector: 'app-user-new',
  imports: [RouterModule, FormsModule],
  templateUrl: './user-new.html',
  styleUrl: './user-new.css',
})
export class UserNew {
  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private notificationService = inject(NotificationService);

  users = this.userService.getAllUsers();

  newUser: Omit<User, 'id'> = { name: '', age: null as any };

  createUser(): void {
    this.userService.createUser(this.newUser);
    this.notificationService.show('User created successfully!', 'success');
    this.router.navigate(['/users']);
  }

  isFormValid(): boolean {
    return this.newUser.name.trim() !== '' && this.newUser.age > 0;
  }

  return(): void {
    this.router.navigate(['/users']);
  }
}
