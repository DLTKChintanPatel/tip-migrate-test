import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipAdminUiDrawerComponent } from './tip-admin-ui-drawer.component';
// MIGRATION: TipQaUiModule removed - components using this module should import TipQaUiSignalComponent directly
// import { TipQaUiModule } from '../tip-qa-ui/tip-qa-ui.module';
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiSignalComponent } from "../tip-qa-ui-signal/tip-qa-ui.component";

@NgModule({
    imports: [
        CommonModule,
        TipQaUiSignalComponent,
        TipUiSortableModule,
        TipAdminUiDrawerComponent
    ],
    exports: [
        TipAdminUiDrawerComponent
    ],
})
export class TipAdminUiDrawerModule { }
