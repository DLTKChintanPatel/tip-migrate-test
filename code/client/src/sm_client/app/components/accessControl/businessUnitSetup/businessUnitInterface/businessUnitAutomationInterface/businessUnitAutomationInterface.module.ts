import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { BusinessUnitAutomationInterfaceComponent } from "./businessUnitAutomationInterface.component";
import { businessUnitAutomationInterfaceState } from "./businessUnitAutomationInterface.state";



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                businessUnitAutomationInterfaceState
            ]
        }),
    ],
    declarations: [BusinessUnitAutomationInterfaceComponent]
    
})
export class BusinessUnitAutomationInterfaceModule {};