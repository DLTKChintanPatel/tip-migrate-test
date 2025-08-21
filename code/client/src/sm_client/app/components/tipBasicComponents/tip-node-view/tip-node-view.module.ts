import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipNodeViewComponent  } from './tip-node-view.component';

@NgModule({
    imports: [
        CommonModule,
        TipNodeViewComponent
    ],
    exports: [
        TipNodeViewComponent
    ]
})
export class TipNodeViewModule { }
