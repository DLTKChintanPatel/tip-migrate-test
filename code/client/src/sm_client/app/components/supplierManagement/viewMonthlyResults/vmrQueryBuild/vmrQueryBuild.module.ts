import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// import { vmrQueryBuildState } from ...;
import { VmrQueryBuild } from "./vmrQueryBuild.component";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SurveyApprovalFindFormModule } from "src/sm_client/app/components/common/findFormAngular/surveyApprovalFindForm/surveyApprovalFindForm.module";


@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        FormsModule,SupplierFindFormModule,
        TipAttributeDirectivesModule,
        SurveyApprovalFindFormModule
    ],
    declarations: [ VmrQueryBuild ]
})

export class VmrQueryBuildModule {};