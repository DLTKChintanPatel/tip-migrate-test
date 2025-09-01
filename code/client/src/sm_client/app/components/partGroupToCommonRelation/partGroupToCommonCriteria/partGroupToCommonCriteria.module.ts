import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { WarehouseFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.module';
import { OperationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module';

@NgModule({
    imports: [
        GridModule,
        DxTextBoxModule,
        CommonModule,
        CommonCriteriaFindFormModule,
        WarehouseFindFormModule,
        OperationFindFormModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./partGroupToCommonCriteria').then(m => m., )
  }
]),
        PartGroupToCommonCriteria
    ],
})

 class PartGroupToCommonCritModule { }

export { PartGroupToCommonCritModule };