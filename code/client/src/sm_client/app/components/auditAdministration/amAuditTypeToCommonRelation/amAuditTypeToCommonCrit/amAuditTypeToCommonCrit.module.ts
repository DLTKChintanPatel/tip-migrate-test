import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { CommonCriteriaFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        GridModule,
        CommonModule,
        CommonCriteriaFindFormModule,
        DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./amAuditTypeToCommonCrit').then(m => m., )
  }
]),
        AmAuditTypeToCommonCrit
    ],
})
class AmAuditTypeToCommonCritModule { }

export { AmAuditTypeToCommonCritModule };
