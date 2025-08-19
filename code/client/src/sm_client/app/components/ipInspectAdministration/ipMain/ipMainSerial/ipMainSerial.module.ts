

import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipTwoPaneFormModule } from "../../../common/tipTwoPaneForm/tipTwoPaneForm.module";
import { IpMainSerialComponent } from "./ipMainSerial.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { ipMainSerialState } from ...;


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipTwoPaneFormModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ IpMainSerialComponent ]
})

export class IpMainSerialtModule {};