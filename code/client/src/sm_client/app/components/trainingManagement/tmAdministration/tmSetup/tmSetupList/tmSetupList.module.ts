import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { TmSetupList } from "./tmSetupList.component";
import { tmSetupListState } from "./tmSetupList.state";
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                tmSetupListState
            ]
        }),
    ],
    declarations: [ TmSetupList ]
})

export class TmSetupListModule {};