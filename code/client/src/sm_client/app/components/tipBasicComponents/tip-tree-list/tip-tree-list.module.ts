import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipTreeListComponent } from './tip-tree-list.component';
import { DxTreeListModule } from 'devextreme-angular';
import { TipListCommonConfigModule } from "../tip-list-common-config/tip-list-common-config.module";

@NgModule({
    imports: [
        CommonModule,
        DxTreeListModule,
        TipListCommonConfigModule,
        TipTreeListComponent
    ],
    exports: [
        TipTreeListComponent
    ],
})
export class TipTreeListModule { }
