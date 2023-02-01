import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRApriserAngularState } from "./gageRRApriserAngular.state";
import { GageRRApriserAngular } from "./gageRRApriserAngular.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRApriserAngularState
            ]
        })
    ],
    declarations: [ GageRRApriserAngular ]
})

export class GageRRApriserAngularModule {};