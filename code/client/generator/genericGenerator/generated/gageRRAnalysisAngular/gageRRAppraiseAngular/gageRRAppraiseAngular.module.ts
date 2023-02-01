import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRAppraiseAngularState } from "./gageRRAppraiseAngular.state";
import { GageRRAppraiseAngular } from "./gageRRAppraiseAngular.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRAppraiseAngularState
            ]
        })
    ],
    declarations: [ GageRRAppraiseAngular ]
})

export class GageRRAppraiseAngularModule {};