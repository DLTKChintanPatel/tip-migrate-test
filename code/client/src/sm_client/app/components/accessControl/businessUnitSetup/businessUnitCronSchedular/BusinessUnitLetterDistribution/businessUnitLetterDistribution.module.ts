import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitLetterDistributionComponent } from "./businessUnitLetterDistribution.component";
import { businessUnitLetterDistributionState } from "./businessUnitLetterDistribution.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                businessUnitLetterDistributionState
            ]
        }),
    ],
    declarations: [ BusinessUnitLetterDistributionComponent ]
})
export class BusinessUnitLetterDistributionModule {};