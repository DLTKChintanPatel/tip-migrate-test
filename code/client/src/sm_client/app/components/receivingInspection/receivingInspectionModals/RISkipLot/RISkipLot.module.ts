import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RISkipLot } from "./RISkipLot.component";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
// import { RITraceabilityModule } from './RISkipLot.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipAttachmentBarModule,
        TipInfoDrilldownModule,
        RISkipLot],
    exports: [RISkipLot],
})
export class RISkipLotModule {}

