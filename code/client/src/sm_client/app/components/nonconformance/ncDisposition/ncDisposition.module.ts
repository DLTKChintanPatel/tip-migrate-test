import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { NcDispositionComponent } from "./ncDisposition.component";
import { NcDispositionState } from "./ncDisposition.state";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { NcTypeListModalModule } from "../../common/ncTypeListModal/ncTypeListModal.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        DragDropModule,
        DxCheckBoxModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        PartNumberFindFormModule,
        ReassigneeFindFormModule,
        DataSegmentFindFormModule,
        NcTypeListModalModule,
        UIRouterModule.forChild({
          states: [
            NcDispositionState
          ]
        }),
    ],
    declarations: [
        NcDispositionComponent
    ],
    exports: [
        NcDispositionComponent
    ]
})
export class NcDispositionModule {}