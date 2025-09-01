import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { WarehouseFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        GridModule,
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        CommonCriteriaFindFormModule,
        WarehouseFindFormModule,
        DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./processToCommonCriteria').then(m => m., )
  }
]),
        ProcessToCommonCriteria
    ],
})
class ProcessToCommonCriteriaModule { }

export { ProcessToCommonCriteriaModule };
