import { Component } from '@angular/core';

@Component({
  selector: 'app-property-binding',
  standalone: true,
  imports: [],
  templateUrl: './property-binding.html',
  styleUrl: './property-binding.scss'
})
export class PropertyBindingComponent {

  // Page title
  title = 'Angular Property Binding';

  // Boolean property examples
  isButtonDisabled = true;
  isChecked = true;

  // String property examples
  inputValue = 'Learning Angular Property Binding';
  tooltipText = 'This is a tooltip using property binding';

  // Image property example
  imageAlt = 'Angular logo';
}