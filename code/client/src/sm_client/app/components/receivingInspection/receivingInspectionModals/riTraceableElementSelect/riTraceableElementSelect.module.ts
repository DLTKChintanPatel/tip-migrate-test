import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RiTraceableElementSelect } from "./riTraceableElementSelect.component";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { RISerialNumberModule } from "../RISerialNumber/RISerialNumber.module";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipQaUiModule,
    TipUiSortableModule,
    DragDropModule,
    TipAttachmentBarModule,
    TipInfoDrilldownModule,
    RISerialNumberModule,
],
  declarations: [RiTraceableElementSelect],
  
  exports:[RiTraceableElementSelect]
})
export class RiTraceableElementSelectModule { }


