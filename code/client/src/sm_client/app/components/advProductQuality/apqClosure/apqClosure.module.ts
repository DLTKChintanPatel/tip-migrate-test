import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UIRouterModule } from "@uirouter/angular";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { ApqClosureComponent } from './apqClosure.component';
import { TipValidationTypeInfoModule } from '../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module';
import { apqClosureState } from './apqClosure.state';



@NgModule({
  imports: [
    CommonModule,
    TipQaUiModule,
    TipUiSortableModule,
    DragDropModule,
    TipAdminUiDrawerModule,
    TipZoomMemoFormModule,
    TipInfoDrilldownModule,
    DataSegmentFindFormModule,
    TipValidationTypeInfoModule,
    UIRouterModule.forChild({
      states: [
        apqClosureState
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
