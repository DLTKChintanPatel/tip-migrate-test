import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RISkipLot } from "./RISkipLot.component";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { RITraceabilityModule } from "../RITraceability/RITraceability.module";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipQaUiModule,
    TipUiSortableModule,
    DragDropModule,
    TipAttachmentBarModule,
    TipInfoDrilldownModule,
    RITraceabilityModule
],
  declarations: [RISkipLot],
  
  exports:[RISkipLot]
})
export class RISkipLotModule { }


