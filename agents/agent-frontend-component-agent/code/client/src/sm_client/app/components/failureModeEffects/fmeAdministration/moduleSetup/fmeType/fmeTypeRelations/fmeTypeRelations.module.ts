import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from '@uirouter/angular';
import { fmeTypeRelationsState } from './fmeTypeRelations.state';
import { FmeTypeRelationsComponent } from './fmeTypeRelations.component';
import { FmeTypeRelApprovalGroupModule } from "./fmeTypeRelApprovalGroup/fmeTypeRelApprovalGroup.module";
import { FmeTypeRelCaTypeModule } from "./fmeTypeRelCaType/fmeTypeRelCaType.module";
import { FmeTypeRelProcessReportModule } from "./fmeTypeRelProcessReport/fmeTypeRelProcessReport.module";

@NgModule({
    imports: [ 
        CommonModule,
        UIRouterModule.forChild({
            states: [
                fmeTypeRelationsState
            ]
        }),
        FmeTypeRelApprovalGroupModule,
        FmeTypeRelCaTypeModule,
        FmeTypeRelProcessReportModule
    ],
    declarations: [FmeTypeRelationsComponent]
})
class FmeTypeRelationsModule { }
export { FmeTypeRelationsModule };