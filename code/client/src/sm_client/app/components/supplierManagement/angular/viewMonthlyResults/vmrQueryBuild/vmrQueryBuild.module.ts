import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { vmrQueryBuildState } from "./vmrQueryBuild.state";
import { VmrQueryBuild } from "./vmrQueryBuild.component";
import { FormsModule } from "@angular/forms";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SurveyApprovalFindFormModule } from "src/sm_client/app/components/common/findFormAngular/surveyApprovalFindForm/surveyApprovalFindForm.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                vmrQueryBuildState
            ]
        }),
        FormsModule,
        SupplierFindFormModule,
        TipAttributeDirectivesModule,
        SurveyApprovalFindFormModule
    ],
    declarations: [ VmrQueryBuild ]
})

export class VmrQueryBuildModule {};