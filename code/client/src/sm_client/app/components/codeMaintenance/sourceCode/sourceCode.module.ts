import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { SourceCodeQueryModule } from './sourceCodeQuery/sourceCodeQuery.module';
import { SourceCodeListModule } from './sourceCodeList/sourceCodeList.module';
import { SourceCodeFormViewModule } from './sourceCodeFormView/sourceCodeFormView.module';
import { SourceCode }  from './sourceCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
// MIGRATION: GenericCodeMaintenanceTabsModule import - this should be from a module file, not component
// import { GenericCodeMaintenanceTabsModule } from './sourceCode.component';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        SourceCodeQueryModule, SourceCodeListModule,
        SourceCodeFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule
        // GenericCodeMaintenanceTabsModule // Commented out due to incorrect import
        ,
        SourceCode
    ],
})
class SourceCodeModule { }

export { SourceCodeModule };
