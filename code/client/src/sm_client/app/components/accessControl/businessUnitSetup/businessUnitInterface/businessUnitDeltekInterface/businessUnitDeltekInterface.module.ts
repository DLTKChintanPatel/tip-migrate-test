import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { BusinessUnitDeltekInterfaceComponent } from "./businessUnitDeltekInterface.component";
import { businessUnitDeltekInterfaceState } from "./businessUnitDeltekInterface.state";



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                businessUnitDeltekInterfaceState
            ]
        }),
    ],
    declarations: [BusinessUnitDeltekInterfaceComponent]
    
})
export class BusinessUnitDeltekInterfaceModule {};