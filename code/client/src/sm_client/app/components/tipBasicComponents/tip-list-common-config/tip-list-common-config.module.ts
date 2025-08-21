import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipListCommonConfigComponent } from './tip-list-common-config.component';
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipListCommonConfigComponent
    ],
    exports: [
        TipListCommonConfigComponent
    ]
})
export class TipListCommonConfigModule { }
