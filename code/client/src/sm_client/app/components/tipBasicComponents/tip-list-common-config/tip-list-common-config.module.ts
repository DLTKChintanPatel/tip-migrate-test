import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipListCommonConfigComponent } from './tip-list-common-config.component';
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule;
        TipListCommonConfigComponent  // Import standalone component instead of declaring
    ],
    declarations: [
        // TipListCommonConfigComponent removed - standalone components cannot be declared
    ],
    exports: [
        TipListCommonConfigComponent
    ]
})
export class TipListCommonConfigModule { }
