import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { IpGlobalParamsValidation } from "./ipGlobalParamsValidation.component";
import { ipGlobalParamsValidationState } from "./ipGlobalParamsValidation.state";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
       TipAttributeDirectivesModule,
       UIRouterModule.forChild({
        states: [
            ipGlobalParamsValidationState    
        ]
    })
    ],
    declarations: [IpGlobalParamsValidation]
   
})
class IpGlobalParamsValidationModule {};

export { IpGlobalParamsValidationModule };