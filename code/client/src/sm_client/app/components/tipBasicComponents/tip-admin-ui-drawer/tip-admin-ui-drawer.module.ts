import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipAdminUiDrawerComponent } from './tip-admin-ui-drawer.component';
import { TipQaUiModule } from '../tip-qa-ui/tip-qa-ui.module';
import { TipUiSortableModule } from '../tip-ui-sortable/tip-ui-sortable.module';
import { DragDropModule } from '@angular/cdk/drag-drop';



@NgModule({
  declarations: [
    TipAdminUiDrawerComponent
  ],
  imports: [
    CommonModule,
    TipQaUiModule,
    TipUiSortableModule,
    DragDropModule
  ],
  exports: [
    TipAdminUiDrawerComponent
  ]
})
export class TipAdminUiDrawerModule { }
