import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DispositionCodeQueryModule } from './dispositionCodeQuery/dispositionCodeQuery.module';
import { DispositionCodeListModule } from './dispositionCodeList/dispositionCodeList.module';
import { DispositionCodeFormViewModule } from './dispositionCodeFormView/dispositionCodeFormView.module';
import { DispositionCode }  from './dispositionCode.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        DispositionCodeQueryModule,
        DispositionCodeListModule,
        DispositionCodeFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        DispositionCode
    ],
})
class DispositionCodeModule { }

export { DispositionCodeModule };
