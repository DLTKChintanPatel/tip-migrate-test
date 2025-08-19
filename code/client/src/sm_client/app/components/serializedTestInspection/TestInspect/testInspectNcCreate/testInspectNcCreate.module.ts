import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { testInspectionNcCreateState } from ...;

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        BrowserModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
