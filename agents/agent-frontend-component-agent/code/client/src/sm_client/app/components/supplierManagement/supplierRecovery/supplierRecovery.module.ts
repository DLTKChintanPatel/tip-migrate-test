// LINT_TAG 212F9058A65BF66C770C9283EAB44BA4051B399D7D3D3FEF4B905CB8A5BC98D3

import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { CorrectiveActionFindFormModule } from "../../common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module";
import { FindFormModule } from "../../common/findFormAngular/genericFindForm/findForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SupplierRecoveryComponent } from "./supplierRecovery.component";
import { supplierRecoveryState } from "./supplierRecovery.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      FindFormModule,
      TipAttachmentBarModule,
      DxHtmlEditorModule,
      TipInfoDrilldownModule,
      SupplierFindFormModule,
      CorrectiveActionFindFormModule,
      UIRouterModule.forChild({
        states: [
            supplierRecoveryState
        ]
      }),
    ],
    declarations: [SupplierRecoveryComponent]
  })

class SupplierRecoveryModule { }

export { SupplierRecoveryModule };
