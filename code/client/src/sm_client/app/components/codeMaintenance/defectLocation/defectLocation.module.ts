import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { DefectlocationqueryModule } from './defectLocationQuery/defectLocationQuery.module';
import { DefectlocationlistModule } from './defectLocationList/defectLocationList.module';
import { DefectLocationFormViewModule } from './defectLocationFormView/defectLocationFormView.module';
import { DefectLocation }  from './defectLocation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        DefectlocationqueryModule,
        DefectlocationlistModule,
        DefectLocationFormViewModule,
        DefectLocation
    ],
})
class DefectLocationModule { }

export { DefectLocationModule };
