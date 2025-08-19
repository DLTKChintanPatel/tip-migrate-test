import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeTcMassDataEntryState } from ...;

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        TipUiSortableModule,
        TipQaUiModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
