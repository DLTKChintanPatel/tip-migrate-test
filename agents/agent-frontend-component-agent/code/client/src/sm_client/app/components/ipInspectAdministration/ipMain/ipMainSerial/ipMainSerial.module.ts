

import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipTwoPaneFormModule } from "../../../common/tipTwoPaneForm/tipTwoPaneForm.module";
import { IpMainSerialComponent } from "./ipMainSerial.component";
import { ipMainSerialState } from "./ipMainSerial.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipTwoPaneFormModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                ipMainSerialState
            ]
        }),
    ],
    declarations: [ IpMainSerialComponent ]
})

export class IpMainSerialtModule {};