import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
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