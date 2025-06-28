import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { bySupplierState } from "./bySupplier.state";
import { BySupplier } from "./bySupplier.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                bySupplierState
            ]
        }),
        GridModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
    declarations: [ BySupplier ]
})

export class BySupplierModule {};