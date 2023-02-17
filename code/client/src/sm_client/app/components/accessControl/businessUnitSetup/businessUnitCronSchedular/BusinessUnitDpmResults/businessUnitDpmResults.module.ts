import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitDpmResultsComponent } from "./businessUnitDpmResults.component";
import { businessUnitDpmResultsState } from "./businessUnitDpmResults.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                businessUnitDpmResultsState
            ]
        }),
    ],
    declarations: [ BusinessUnitDpmResultsComponent ]
})
export class BusinessUnitDpmResultsModule {};