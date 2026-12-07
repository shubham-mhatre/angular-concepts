import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolation',
  standalone: true,
  imports: [],
  templateUrl: './interpolation.html',
  styleUrl: './interpolation.scss'
})
export class InterpolationComponent {

  // Component properties
  title = 'Angular Interpolation';
  userName = 'John';
  role = 'Angular Developer';
  age = 28;
  price = 1500;
  quantity = 3;

  // Expression examples
  firstName = 'John';
  lastName = 'Doe';

  // Null and undefined examples
  emptyValue: string | null = null;
  undefinedValue: string | undefined = undefined;

  // Method used in the template
  getWelcomeMessage(): string {
    return `Welcome, ${this.userName}!`;
  }

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  // Code examples displayed on the page
  basicExample = `export class ExampleComponent {
  title = 'Hello Angular';
}`;

  basicTemplateExample = `<h1>{{ title }}</h1>`;

  expressionExample = `<p>{{ 10 + 20 }}</p>
<p>{{ price * quantity }}</p>
<p>{{ firstName + ' ' + lastName }}</p>`;

  methodExample = `<h2>{{ getWelcomeMessage() }}</h2>`;

  nullExample = `emptyValue = null;
undefinedValue = undefined;

<p>{{ emptyValue }}</p>
<p>{{ undefinedValue }}</p>`;

  interpolationLimitExample = `// Interpolation displays values as text
<p>{{ isActive }}</p>

// For a boolean property, use property binding
<button [disabled]="isDisabled">
  Submit
</button>`;
}