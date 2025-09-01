import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./apprGrpRelationOverview.component').then(m => m., )
  }
]),
        ApprGrpRelationOverviewComponent
    ],
})
class ApprGrpRelationOverviewModule { }

export { ApprGrpRelationOverviewModule };
