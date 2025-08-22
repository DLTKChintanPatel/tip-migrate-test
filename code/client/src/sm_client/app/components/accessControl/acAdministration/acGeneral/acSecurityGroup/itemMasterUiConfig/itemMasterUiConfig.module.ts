// LINT_TAG 564582B7AD0E6E0142F6409570E67C59877A1383F9A0DF3E6E195A9BD9C6E2A6
'use strict';
import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { ItemMasterUiConfigPartNumberModule } from "./itemMasterUiConfigPartNumber/itemMasterUiConfigPartNumber.module";
import { ItemMasterUiConfigQueryModule } from "./itemMasterUiConfigQuery/itemMasterUiConfigQuery.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ItemMasterUiConfigComponent  } from './itemMasterUiConfig.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        //child modules
        // DxCheckBoxModule,
        // TipAttachmentBarModule,
        FindFormModule,
        LanguageOptionsModule,
        ItemMasterUiConfigPartNumberModule,
        ItemMasterUiConfigQueryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        ItemMasterUiConfigComponent
    ],
})

class ItemMasterUiConfigModule { }

export { ItemMasterUiConfigModule };
