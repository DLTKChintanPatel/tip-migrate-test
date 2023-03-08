import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { BusinessUnitOracleInterfaceComponent } from "./businessUnitOracleInterface.component";
import { businessUnitOracleInterfaceState } from "./businessUnitOracleInterface.state";



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                businessUnitOracleInterfaceState
            ]
        }),
    ],
    declarations: [BusinessUnitOracleInterfaceComponent]
    
})
export class BusinessUnitOracleInterfaceModule {};