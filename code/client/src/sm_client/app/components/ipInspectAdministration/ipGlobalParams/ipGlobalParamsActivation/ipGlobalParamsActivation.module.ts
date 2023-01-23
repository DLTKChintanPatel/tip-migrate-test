import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { IpGlobalParamsActivation } from "./ipGlobalParamsActivation.component";
import { ipGlobalParamsActivationState } from "./ipGlobalParamsActivation.state";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
       TipAttributeDirectivesModule,
       UIRouterModule.forChild({
        states: [
            ipGlobalParamsActivationState    
        ]
    })
    ],
    declarations: [IpGlobalParamsActivation]
   
})
class IpGlobalParamsActivationModule {};

export { IpGlobalParamsActivationModule };