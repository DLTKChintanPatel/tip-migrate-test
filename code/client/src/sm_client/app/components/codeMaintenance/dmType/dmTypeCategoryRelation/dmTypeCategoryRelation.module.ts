import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DmCategoryFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        DmCategoryFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmTypeCategoryRelation').then(m => m., )
  }
]),
        DmTypeCategoryRelation
    ],
})
class DmTypeCategoryRelationModule { }

export { DmTypeCategoryRelationModule };
