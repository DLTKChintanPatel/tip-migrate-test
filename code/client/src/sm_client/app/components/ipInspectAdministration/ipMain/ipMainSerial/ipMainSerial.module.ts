

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipTwoPaneFormModule } from "../../../common/tipTwoPaneForm/tipTwoPaneForm.module";
import { IpMainSerialComponent } from "./ipMainSerial.component";
import { ipMainSerialState } from "./ipMainSerial.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipTwoPaneFormModule,
        UIRouterModule.forChild({
            states: [
                ipMainSerialState
            ]
        }),
    ],
    declarations: [ IpMainSerialComponent ]
})

export class IpMainSerialtModule {};