import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { InventoryItemNumberFindFormModule } from "../../../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { MaterialExpirationWarningMessagesModule } from "../../../common/materialExpirationWarningMessages/materialExpirationWarningMessages.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipTwoPaneFormModule } from "../../../common/tipTwoPaneForm/tipTwoPaneForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { MaterialAllocation } from "./materialAllocation.component";
import { materialAllocationState } from "./materialAllocation.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      TipAttachmentBarModule,
      DxHtmlEditorModule,
      WorkOrderFindFormModule,
      InventoryItemNumberFindFormModule,
      TipTwoPaneFormModule,
      MaterialExpirationWarningMessagesModule,
      TipAttributeDirectivesModule,
      TipInfoDrilldownModule,
      TipDownloadFileModule,
      UIRouterModule.forChild({
        states: [
          materialAllocationState
        ]
      }),
    ],
    declarations: [ MaterialAllocation ],
  })
export class MaterialAllocationModule { }