import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { BusinessUnitOutboundInterfaceComponent } from "./businessUnitOutboundInterface.component";
import { businessUnitOutboundInterfaceState } from "./businessUnitOutboundInterface.state";




@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                businessUnitOutboundInterfaceState
            ]
        }),
    ],
    declarations: [BusinessUnitOutboundInterfaceComponent]
    
})
export class BusinessUnitOutboundInterfaceModule {};