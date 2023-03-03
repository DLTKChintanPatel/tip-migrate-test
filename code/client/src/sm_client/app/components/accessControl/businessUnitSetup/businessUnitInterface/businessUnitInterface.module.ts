import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitAutomationInterfaceModule } from "./businessUnitAutomationInterface/businessUnitAutomationInterface.module";
import { BusinessUnitInterfaceComponent } from "./businessUnitInterface.component";
import { businessUnitInterfaceState } from "./businessUnitInterface.state";



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        BusinessUnitAutomationInterfaceModule,
        UIRouterModule.forChild({
            states: [
                businessUnitInterfaceState
            ]
        }),
    ],
    declarations: [BusinessUnitInterfaceComponent]
    
})
export class BusinessUnitInterfaceModule {};