import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { FmeClosureComponent } from "./fmeClosure.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeClosureState } from ...;

@NgModule({
    imports: [
        CommonModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipAdminUiDrawerModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        DataSegmentFindFormModule,
        TipValidationTypeInfoModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        FmeClosureComponent
    ],
    exports: [
        FmeClosureComponent
    ]
})
