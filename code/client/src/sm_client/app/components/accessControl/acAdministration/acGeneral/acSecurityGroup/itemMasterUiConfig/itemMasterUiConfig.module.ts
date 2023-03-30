// LINT_TAG 564582B7AD0E6E0142F6409570E67C59877A1383F9A0DF3E6E195A9BD9C6E2A6
'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { ItemMasterUiConfigPartNumberModule } from "./itemMasterUiConfigPartNumber/itemMasterUiConfigPartNumber.module";
import { ItemMasterUiConfigQueryModule } from "./itemMasterUiConfigQuery/itemMasterUiConfigQuery.module";
import { itemMasterUiConfigState } from "./itemMasterUiConfig.state";
import { ItemMasterUiConfigComponent } from "./itemMasterUiConfig.component";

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
      UIRouterModule.forChild({
        states: [
          itemMasterUiConfigState
        ]
      }),
    ],
    declarations: [ItemMasterUiConfigComponent],
    entryComponents: []
  })

class ItemMasterUiConfigModule { }

export { ItemMasterUiConfigModule };
