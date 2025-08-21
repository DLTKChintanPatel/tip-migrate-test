import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipAdminUiDrawerComponent } from './tip-admin-ui-drawer.component';
import { TipQaUiModule } from '../tip-qa-ui/tip-qa-ui.module';
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";

@NgModule({
  declarations: [
    TipAdminUiDrawerComponent
  ],
  imports: [
    CommonModule,
    TipQaUiModule,
    TipUiSortableModule
    ],
  exports: [
    TipAdminUiDrawerComponent
  ],})
export class TipAdminUiDrawerModule { }
