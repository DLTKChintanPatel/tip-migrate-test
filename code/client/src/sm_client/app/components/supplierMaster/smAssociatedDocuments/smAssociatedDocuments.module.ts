import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DmDocumentFindFormModule } from "../../common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.module";
import { PoNumberFindFormModule } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ReceiverFindFormModule } from "../../common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { SmAssociatedDocumentsComponent } from "./smAssociatedDocuments.component";
import { smAssociatedDocumentsState } from "./smAssociatedDocuments.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        ReceiverFindFormModule,
        PoNumberFindFormModule,
        DmDocumentFindFormModule,
        TipDownloadFileModule,
        TipInfoDrilldownModule,
        UIRouterModule.forChild({
          states: [smAssociatedDocumentsState]
        }),
    ],
    declarations: [SmAssociatedDocumentsComponent],
    exports: []
})
export class SmAssociatedDocumentsModule {}
