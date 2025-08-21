import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router disabled during Angular Router migration
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FmeTypeRelationsComponent } from './fmeTypeRelations.component';
import { FmeTypeRelApprovalGroupModule } from "./fmeTypeRelApprovalGroup/fmeTypeRelApprovalGroup.module";
import { FmeTypeRelCaTypeModule } from "./fmeTypeRelCaType/fmeTypeRelCaType.module";
import { FmeTypeRelProcessReportModule } from './fmeTypeRelProcessReport/fmeTypeRelProcessReport.module';

@NgModule({
    imports: [ 
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
    FmeTypeRelApprovalGroupModule,
        FmeTypeRelCaTypeModule,
        FmeTypeRelProcessReportModule
    ],
    declarations: [FmeTypeRelationsComponent],
})
class FmeTypeRelationsModule { }
export { FmeTypeRelationsModule };