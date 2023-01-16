import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { IpGlobalParamsAutoSampling } from "./ipGlobalParamsAutoSampling.component";
import { ipGlobalParamsAutoSamplingState } from "./ipGlobalParamsAutoSampling.state";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
       UIRouterModule.forChild({
        states: [
            ipGlobalParamsAutoSamplingState    
        ]
    })
    ],
    declarations: [IpGlobalParamsAutoSampling]
   
})
class IpGlobalParamsAutoSamplingModule {};

export { IpGlobalParamsAutoSamplingModule };