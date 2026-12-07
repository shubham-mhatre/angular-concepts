import { Component } from '@angular/core';


@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [],
  templateUrl: './templates.html',
  styleUrl: './templates.scss'
})
export class TemplatesComponent {

  inlineTemplateExample = `
    @Component({
      selector: 'app-example',
      standalone: true,
      template: '<h1>Hello Angular</h1>'
    })
    export class ExampleComponent {}
  `;

  externalTemplateExample = `
    @Component({
      selector: 'app-example',
      standalone: true,
      templateUrl: './example.html'
    })
    export class ExampleComponent {}
  `;

  interpolationExample = `
    @Component({
      selector: 'app-example',
      standalone: true,
      template: '<h2>{{ title }}</h2>'
    })
    export class ExampleComponent {
      title = 'Welcome to Angular';
    }
  `;

  conditionalExample = `
    @if (isLoggedIn) {
      <h2>Welcome back!</h2>
    } @else {
      <h2>Please log in.</h2>
  }`;

  loopExample = `
<ul>
  @for (product of products; track product.id) {
    <li>{{ product.name }}</li>
  } @empty {
    <li>No products found.</li>
  }
</ul>`;

  templateReferenceExample = `
<input #usernameInput type="text" />

<button (click)="showValue(usernameInput.value)">
  Show Value
</button>`;

  ngTemplateExample = `
<ng-template #messageTemplate>
  <p>This content is inside ng-template.</p>
</ng-template>`;

  ngContainerExample = `
<ng-container>
  <h2>Angular Templates</h2>
  <p>Learn template concepts.</p>
</ng-container>`;

  // Demo data
  demoTitle = 'Welcome to Angular Templates';

  demoProducts = [
    { id: 1, name: 'Laptop', price: 55000 },
    { id: 2, name: 'Keyboard', price: 1500 },
    { id: 3, name: 'Mouse', price: 800 }
  ];
}