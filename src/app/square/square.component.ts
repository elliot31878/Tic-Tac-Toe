import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-square',
  standalone: false,
  templateUrl: './square.component.html',
})
export class SquareComponent {
  @Input() value: string | null = null;
}
