import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { IpGlobalParamsValidation } from "./ipGlobalParamsValidation.component";
import { ipGlobalParamsValidationState } from "./ipGlobalParamsValidation.state";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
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