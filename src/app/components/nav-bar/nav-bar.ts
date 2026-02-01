import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonLink } from '../../Interfaces/buttonLink';
@Component({
  selector: 'app-nav-bar',
  imports: [RouterModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  buttonLink = input.required<ButtonLink>();
}
