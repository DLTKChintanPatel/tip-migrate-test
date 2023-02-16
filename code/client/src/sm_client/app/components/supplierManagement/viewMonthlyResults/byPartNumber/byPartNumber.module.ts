import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { byPartNumberState } from "./byPartNumber.state";
import { ByPartNumber } from "./byPartNumber.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                byPartNumberState
            ]
        }),
        GridModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
    declarations: [ ByPartNumber ]
})

export class ByPartNumberModule {};