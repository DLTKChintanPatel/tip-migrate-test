import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRAppraiserAngularState } from "./gageRRAppraiserAngular.state";
import { GageRRAppraiserAngular } from "./gageRRAppraiserAngular.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRAppraiserAngularState
            ]
        })
    ],
    declarations: [ GageRRAppraiserAngular ]
})

export class GageRRAppraiserAngularModule {};