
import { Component } from '@angular/core';

@Component({
  selector: 'app-components',
  standalone: true,
  imports: [],
  templateUrl: './components.html',
  styleUrl: './components.scss'
})
export class ComponentsComponent {

  componentExample = `import { Component } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  template: \`
    <h2>{{ name }}</h2>
    <p>{{ role }}</p>
  \`,
  styles: [\`
    h2 {
      color: #2563eb;
    }
  \`]
})
export class UserProfileComponent {
  name = 'Shubham Mhatre';
  role = 'Java full-stack developer';
}`;

  usageExample = `<app-user-profile></app-user-profile>`;
}
