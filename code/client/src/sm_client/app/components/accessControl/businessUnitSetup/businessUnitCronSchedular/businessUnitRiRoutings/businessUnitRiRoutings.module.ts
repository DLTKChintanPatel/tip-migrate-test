import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitRiRoutingsComponent } from "./businessUnitRiRoutings.component";
import { businessUnitRiRoutingsState } from "./businessUnitRiRoutings.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                businessUnitRiRoutingsState
            ]
        }),
    ],
    declarations: [ BusinessUnitRiRoutingsComponent ]
})
export class BusinessUnitRiRoutingsModule {};