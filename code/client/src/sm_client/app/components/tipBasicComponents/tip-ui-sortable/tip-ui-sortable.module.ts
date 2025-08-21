import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipUiSortableComponent  } from './tip-ui-sortable.component';

@NgModule({
    imports: [
        CommonModule,
        TipUiSortableComponent
    ],
    exports: [
        TipUiSortableComponent
    ]
})
export class TipUiSortableModule { }
