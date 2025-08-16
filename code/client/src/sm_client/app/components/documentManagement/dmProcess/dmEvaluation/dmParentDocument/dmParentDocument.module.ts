import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dmParentDocumentState } from "./dmParentDocument.state";
import { DmParentDocumentComponent } from "./dmParentDocument.component";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { BrowserModule } from "@angular/platform-browser";
import { TipAdminUiDrawerModule } from "../../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { TipTreeListModule } from "../../../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { TipZoomMemoFormModule } from "../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { ProjectFindFormModule } from "../../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { ProgramFindFormModule } from "../../../../common/findFormAngular/programFindForm/programFindForm.module";
import { DepartmentFindFormModule } from "../../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { DmCategoryFindFormModule } from "../../../../common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module";
import { ProductGroupFindFormModule } from "../../../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProductSubGroupFindFormModule } from "../../../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { KeywordFindFormModule } from "../../../../common/findFormAngular/keywordFindForm/keywordFindForm.module";
import { FracasIdentifierFindFormModule } from "../../../../common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.module";
import { ContractFindFormModule } from "../../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { FactoryFindFormModule } from "../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { TipLinkedCaCreationPromptModule } from "../../../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { DataSegmentFindFormModule } from "../../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipDownloadFileModule } from "../../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipNodeViewModule } from "../../../../tipBasicComponents/tip-node-view/tip-node-view.module";
import { TipUiSortableModule } from "../../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { LinkedNcCreationPromptModule } from "../../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { FileFormModule } from "../../../../common/findFormAngular/fileForm/fileForm.module"

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    BrowserModule,
    TipAdminUiDrawerModule,
    TipQaUiModule,
    GridModule,
    TipTreeListModule,
    TipZoomMemoFormModule,
    ProjectFindFormModule,
    ProgramFindFormModule,
    ContractFindFormModule,
    DepartmentFindFormModule,
    DmCategoryFindFormModule,
    ProductGroupFindFormModule,
    ProductSubGroupFindFormModule,
    KeywordFindFormModule,
    FracasIdentifierFindFormModule,
    FactoryFindFormModule,
    TipLinkedCaCreationPromptModule,
    DataSegmentFindFormModule,
    TipDownloadFileModule,
    DxHtmlEditorModule,
    DxTextBoxModule,
    TipNodeViewModule,
    TipUiSortableModule,
    DragDropModule,
    LinkedNcCreationPromptModule,
    FileFormModule,
    UIRouterModule.forChild({
        states: [
            dmParentDocumentState
        ]
      }),
  ],
  declarations: [ DmParentDocumentComponent ]
})
class DmParentDocumentModule { }

export { DmParentDocumentModule };
