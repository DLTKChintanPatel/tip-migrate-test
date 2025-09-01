import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { DxTextBoxModule } from "devextreme-angular";
import { CommonCriteriaFindFormModule } from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxTextBoxModule,
        CommonCriteriaFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./amCommodityToCommonCrit').then(m => m., )
  }
]),
        AmCommodityToCommonCrit
    ],
})
class AmCommodityToCommonCritModule { }

export { AmCommodityToCommonCritModule };