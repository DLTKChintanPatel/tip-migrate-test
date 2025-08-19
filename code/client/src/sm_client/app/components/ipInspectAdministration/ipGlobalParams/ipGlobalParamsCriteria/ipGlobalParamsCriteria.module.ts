import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { IpGlobalParamsCriteria } from "./ipGlobalParamsCriteria.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { ipGlobalParamsCriteriaState } from ...;


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
		TipTrimSpaceModule,
       ReassigneeFindFormModule,
       TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [IpGlobalParamsCriteria]
   
})
class IpGlobalParamsCriteriaModule {};

export { IpGlobalParamsCriteriaModule };