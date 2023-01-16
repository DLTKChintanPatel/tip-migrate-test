import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { tmSetupState } from "./tmSetup.state";
import { TmSetupComponent } from "./tmSetup.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                tmSetupState
            ]
        }),
    ],
    declarations: [ TmSetupComponent ]
})

export class TmSetupComponentpModule {};