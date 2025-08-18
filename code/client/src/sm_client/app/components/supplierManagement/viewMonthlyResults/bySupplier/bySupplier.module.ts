import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { bySupplierState } from ...;
import { BySupplier } from "./bySupplier.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,FormsModule,
        TipAttributeDirectivesModule
    ],
    declarations: [ BySupplier ]
})

export class BySupplierModule {};