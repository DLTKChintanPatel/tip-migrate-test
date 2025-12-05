import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipValidationTypeInfoComponent  } from './tip-validation-type-info.component';

@NgModule({
    imports: [
        CommonModule,
        TipValidationTypeInfoComponent
    ],
    exports: [
        TipValidationTypeInfoComponent
    ]
})
export class TipValidationTypeInfoModule { }
