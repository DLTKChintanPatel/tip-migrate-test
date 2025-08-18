import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { ApqClosureComponent } from './apqClosure.component';
import { TipValidationTypeInfoModule } from '../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module';
// MIGRATION: State files will be converted to Angular Router routes
// import { apqClosureState } from ...;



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
        RouterModule
  ],
  declarations: [
      ApqClosureComponent
  ],
  exports: [
      ApqClosureComponent
  ]
})
export class ApqClosureModule { }
