// LINT_TAG 12E89B73F11B86D8092A80C93BEC4A4A42C98F94E52B82DC2FAC8C838790B3C8

import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AssetTransactionFormViewModule } from "./assetTransactionFormView/assetTransactionFormView.module";
import { AssetTransactionGridviewModule } from "./assetTransactionGridview/assetTransactionGridview.module";
import { AssetTransactionQueryModule } from './assetTransactionQuery/assetTransactionQuery.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        FindFormModule,
        //child modules
        AssetTransactionQueryModule,
        AssetTransactionGridviewModule,
        AssetTransactionFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./assetTransaction.component').then(m => m.AssetTransactionFormViewModule)
  }
]),
        AssetTransactionComponent
    ],
})

class AssetTransactionModule { }

export { AssetTransactionModule };
