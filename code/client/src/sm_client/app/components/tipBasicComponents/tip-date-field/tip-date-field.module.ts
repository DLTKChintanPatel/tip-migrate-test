import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipDateFieldComponent } from './tip-date-field.component';
import { DxDateBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        DxDateBoxModule,
        TipDateFieldComponent
    ],
    exports: [
        TipDateFieldComponent
    ]
})
export class TipDateFieldModule { }
