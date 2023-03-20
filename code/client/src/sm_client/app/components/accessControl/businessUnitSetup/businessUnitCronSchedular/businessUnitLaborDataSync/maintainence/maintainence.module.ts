


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { MaintainenceComponent } from "./maintainence.component";
import { maintainenceState } from "./maintainence.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                maintainenceState
            ]
        }),
    ],
    declarations: [ MaintainenceComponent ]
})

export class MaintainenceModule {};