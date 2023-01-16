import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { TmSetupList } from "./tmSetupList.component";
import { tmSetupListState } from "./tmSetupList.state";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                tmSetupListState
            ]
        }),
    ],
    declarations: [ TmSetupList ]
})

export class TmSetupListpModule {};