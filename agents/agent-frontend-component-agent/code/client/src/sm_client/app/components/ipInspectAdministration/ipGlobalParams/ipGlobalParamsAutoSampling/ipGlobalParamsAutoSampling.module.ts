import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { IpGlobalParamsAutoSampling } from "./ipGlobalParamsAutoSampling.component";
import { ipGlobalParamsAutoSamplingState } from "./ipGlobalParamsAutoSampling.state";


@NgModule({
    imports: [
       CommonModule,
       FormsModule,
		TipTrimSpaceModule,
       TipAttributeDirectivesModule,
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