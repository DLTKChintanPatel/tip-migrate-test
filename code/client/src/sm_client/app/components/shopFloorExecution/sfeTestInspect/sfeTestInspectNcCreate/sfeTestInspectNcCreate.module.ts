import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { SfeTestInspectNcCreateComponent } from "./sfeTestInspectNcCreate.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeTestInspectNcCreateState } from ...;

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SfeTestInspectNcCreateComponent],
})

