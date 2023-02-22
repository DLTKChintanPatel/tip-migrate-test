import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitSrMonthlyResultComponent } from "./businessUnitSrMonthlyResult.component";
import { businessUnitSrMonthlyResultState } from "./businessUnitSrMonthlyResult.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                businessUnitSrMonthlyResultState
            ]
        }),
    ],
    declarations: [ BusinessUnitSrMonthlyResultComponent ]
})
export class BusinessUnitSrMonthlyResultModule {};