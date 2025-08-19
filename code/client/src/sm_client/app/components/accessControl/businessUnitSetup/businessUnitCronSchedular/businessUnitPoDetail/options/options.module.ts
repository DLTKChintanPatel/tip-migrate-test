


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { OptionsComponent } from "./options.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { optionsState } from ...;


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ OptionsComponent ]
})

export class OptionsModule {};