import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { WorkOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { AssetNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { PoNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { CategoryCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.module';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        LoginIdFindFormModule,
        WorkOrderFindFormModule,
        AssetNumberFindFormModule,
        PoNumberFindFormModule,
        CategoryCodeFindFormModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./assetRepairQuery').then(m => m.Component)
  }
]),
        AssetRepairQuery
    ],
})
class AssetRepairQueryModule { }

export { AssetRepairQueryModule };