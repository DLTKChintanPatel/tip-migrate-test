import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitPoDetailComponent } from "./businessUnitPoDetail.component";
import { businessUnitPoDetailState } from "./businessUnitPoDetail.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                businessUnitPoDetailState
            ]
        }),
    ],
    declarations: [ BusinessUnitPoDetailComponent ]
})
export class BusinessUnitPoDetailModule {};