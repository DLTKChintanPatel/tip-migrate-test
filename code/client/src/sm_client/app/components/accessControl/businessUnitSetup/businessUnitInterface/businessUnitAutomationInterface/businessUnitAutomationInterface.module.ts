import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitAutomationInterfaceComponent } from "./businessUnitAutomationInterface.component";
import { businessUnitAutomationInterfaceState } from "./businessUnitAutomationInterface.state";



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                businessUnitAutomationInterfaceState
            ]
        }),
    ],
    declarations: [BusinessUnitAutomationInterfaceComponent]
    
})
export class BusinessUnitAutomationInterfaceModule {};