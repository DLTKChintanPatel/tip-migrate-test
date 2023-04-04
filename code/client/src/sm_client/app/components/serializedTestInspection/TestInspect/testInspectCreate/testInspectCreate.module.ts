import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TestInspectCreateComponent } from "./testInspectCreate.component";
import { testInspectCreateState } from "./testInspectCreate.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        WorkOrderFindFormModule,
        TipAttachmentBarModule,
        TipDownloadFileModule,
        AssetNumberFindFormModule,
        UIRouterModule.forChild({
          states: [
            testInspectCreateState
          ]
        }),
    ],
    declarations: [
        TestInspectCreateComponent
    ],
    exports: [
    ]
})
export class TestInspectCreateModule {}