import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { IpGlobalParamsCriteria } from "./ipGlobalParamsCriteria.component";
import { ipGlobalParamsCriteriaState } from "./ipGlobalParamsCriteria.state";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
       ReassigneeFindFormModule,
       TipAttributeDirectivesModule,
       UIRouterModule.forChild({
        states: [
            ipGlobalParamsCriteriaState    
        ]
    })
    ],
    declarations: [IpGlobalParamsCriteria]
   
})
class IpGlobalParamsCriteriaModule {};

export { IpGlobalParamsCriteriaModule };