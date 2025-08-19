import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GenericHistoryModule } from "../../../tipTypeParameterComponents/genericHistory/genericHistory.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeNcActionHistoryState } from ...;



@NgModule({
    imports: [
        CommonModule,
        GenericHistoryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
