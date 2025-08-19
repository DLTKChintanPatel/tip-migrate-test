import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { CopyMultiNcFormModule } from "../../../common/copyMultiNcForm/copyMultiNcForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { MassReassCommForNcCaModule } from "../../../common/massReassCommForNcCaAngular/massReassCommForNcCa.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { TipConditionFormatModule } from "../../../tipBasicComponents/tip-condition-format/tip-condition-format.module";
import { TipPivotGridModule } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeNcListState } from ...;

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        TipPivotGridModule,
        LocationFindFormModule,
        LoginIdFindFormModule,
        FormsModule,
        DxCheckBoxModule,
        MassReassCommForNcCaModule,
        CopyMultiNcFormModule,
        TipConditionFormatModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
