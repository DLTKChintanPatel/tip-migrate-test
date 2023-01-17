import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { TmSetupEscalation } from "./tmSetupEscalation.component";
import { tmSetupEscalation } from "./tmSetupEscalation.state";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                tmSetupEscalation
            ]
        }),
    ],
    declarations: [ TmSetupEscalation ]
})

export class TmSetupListModule {};