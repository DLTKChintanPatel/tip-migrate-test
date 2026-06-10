import { Component, Input, OnInit , input} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tip-validation-type-info',
  templateUrl: './tip-validation-type-info.component.html',
  standalone: true,
  imports: [
    CommonModule
  ]
})
export class TipValidationTypeInfoComponent {
  @Input() isFromRiUIConfig: boolean;
  lang = input<any>();
}
