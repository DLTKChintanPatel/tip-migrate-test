


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { BusinessUnitCronSchedularComponent } from "./businessUnitCronSchedular.component";
import { businessUnitCronSchedularState } from "./businessUnitCronSchedular.state";




@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                businessUnitCronSchedularState
            ]
        }),
    ],
    declarations: [ BusinessUnitCronSchedularComponent ]
})

export class BusinessUnitCronSchedularModule {};