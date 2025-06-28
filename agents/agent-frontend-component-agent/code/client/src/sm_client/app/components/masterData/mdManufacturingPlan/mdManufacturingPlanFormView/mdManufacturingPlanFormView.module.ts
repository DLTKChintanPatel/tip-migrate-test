// // LINT_TAG AE0139D9DD7AF784F8E8051F74879C21EACBBF195AD62539D4170D5BFA57BD1E
'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanFormViewComponent } from "./mdManufacturingPlanFormView.component";
import { mdManufacturingPlanFormViewState } from "./mdManufacturingPlanFormView.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      //child modules
      TipInfoDrilldownModule,
      PartNumberFindFormModule,
      TipAttachmentBarModule,
      DxCheckBoxModule,
      DxHtmlEditorModule,
      UIRouterModule.forChild({
        states: [
            mdManufacturingPlanFormViewState
        ]
      }),
    ],
    declarations: [MdManufacturingPlanFormViewComponent]
  })

class MdManufacturingPlanFormViewModule { }

export { MdManufacturingPlanFormViewModule };
