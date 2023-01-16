import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { IpGlobalParamsActivation } from "./ipGlobalParamsActivation.component";
import { ipGlobalParamsActivationState } from "./ipGlobalParamsActivation.state";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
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