import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UIRouterModule } from "@uirouter/angular";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { ApqClosureComponent } from './apqClosure.component';
import { apqIdentificationState } from '../apqIdentification/apqIdentification.state';
import { TipValidationTypeInfoModule } from '../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module';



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
    UIRouterModule.forChild({
      states: [
        apqIdentificationState
      ]
    }),
  ],
  declarations: [
      ApqClosureComponent
  ],
  exports: [
      ApqClosureComponent
  ]
})
export class ApqClosureModule { }
