import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-error-message',
  styleUrl: './error-message.css',
  templateUrl: './error-message.html',
})
export class ErrorMessage {
  readonly message = input.required<string>();
  readonly canRetry = input(true);
  readonly retry = output<void>();
}
