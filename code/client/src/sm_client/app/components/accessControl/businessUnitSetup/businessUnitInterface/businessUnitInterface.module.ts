import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitAutomationInterfaceModule } from "./businessUnitAutomationInterface/businessUnitAutomationInterface.module";
import { BusinessUnitDeltekInterfaceModule } from "./businessUnitDeltekInterface/businessUnitDeltekInterface.module";
import { BusinessUnitGeneralInterfaceModule } from "./businessUnitGeneralInterface/businessUnitGeneralInterface.module";
import { BusinessUnitInterfaceComponent } from "./businessUnitInterface.component";
import { businessUnitInterfaceState } from "./businessUnitInterface.state";
import { BusinessUnitOracleInterfaceModule } from "./businessUnitOracleInterface/businessUnitOracleInterface.module";
import { BusinessUnitOutboundInterfaceModule } from "./businessUnitOutboundInterface/businessUnitOutboundInterface.module";



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        BusinessUnitAutomationInterfaceModule,
        BusinessUnitDeltekInterfaceModule,
        BusinessUnitGeneralInterfaceModule,
        BusinessUnitOracleInterfaceModule,
        BusinessUnitOutboundInterfaceModule,
        UIRouterModule.forChild({
            states: [
                businessUnitInterfaceState
            ]
        }),
    ],
    declarations: [BusinessUnitInterfaceComponent]
    
})
export class BusinessUnitInterfaceModule {};