import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ViewAllocationsList } from './viewAllocationsList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
import { CommonModule } from "@angular/common";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { FormsModule } from "@angular/forms";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipConditionFormatModule } from "src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        QueryBuilderModule,
        CommonModule,
        GridModule,
        TipAttachmentBarModule,
        TipDateFieldModule,
        TipAttributeDirectivesModule,
        FormsModule,
        TipTrimSpaceModule,
        TipDownloadFileModule,
        TipConditionFormatModule,
        DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ViewAllocationsList
    ],
})
class ViewAllocationsListModule { }

export { ViewAllocationsListModule };
