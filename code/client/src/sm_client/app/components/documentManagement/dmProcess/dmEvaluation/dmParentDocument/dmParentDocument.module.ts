import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
// BrowserModule removed - should only be used in app.module.ts
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipTreeListModule } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { DepartmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { DmCategoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module";
import { ProductGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProductSubGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { KeywordFindFormModule } from "src/sm_client/app/components/common/findFormAngular/keywordFindForm/keywordFindForm.module";
import { FracasIdentifierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { TipLinkedCaCreationPromptModule } from "src/sm_client/app/components/tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipNodeViewModule } from "src/sm_client/app/components/tipBasicComponents/tip-node-view/tip-node-view.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { LinkedNcCreationPromptModule } from "../../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { FileFormModule } from "src/sm_client/app/components/common/findFormAngular/fileForm/fileForm.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // BrowserModule removed - CommonModule is sufficient for feature modules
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
        LinkedNcCreationPromptModule,
        FileFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmParentDocument.component').then(m => m., )
  }
]),
        DmParentDocumentComponent
    ],
})
export class DmParentDocumentModule {}
