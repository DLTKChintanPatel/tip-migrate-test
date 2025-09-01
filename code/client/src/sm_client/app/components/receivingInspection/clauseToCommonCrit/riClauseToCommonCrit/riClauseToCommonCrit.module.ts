import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// import { WarehouseFindFormModule } from './riClauseToCommonCrit.component';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        DxTextBoxModule,
        CommonCriteriaFindFormModule,
        // WarehouseFindFormModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./riClauseToCommonCriteria').then(m => m.WarehouseFindFormModule)
  }
]),
        RiClauseToCommonCriteria
    ],
})
class RiClauseToCommonCritModule { }

export { RiClauseToCommonCritModule };
