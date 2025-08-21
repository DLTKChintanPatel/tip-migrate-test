import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'tip-validation-type-info',
  templateUrl: './tip-validation-type-info.component.html'
})
export class TipValidationTypeInfoComponent {
  @Input() isFromRiUIConfig: boolean;
  @Input() vari: any;
}
