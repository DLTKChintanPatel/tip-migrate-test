'use strict';
import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
    // MIGRATION: Angular Router will be configured separately
    RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./itemMasterUiConfig.component').then(m => m.Component)
  }
]),
    ItemMasterUiConfigComponent
],
})

class ItemMasterUiConfigModule { }

export { ItemMasterUiConfigModule };
