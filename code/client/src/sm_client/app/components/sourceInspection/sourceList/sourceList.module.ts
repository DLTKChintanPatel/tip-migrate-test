

import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { PoNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        PoNumberFindFormModule,
        TipPivotGridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./sourceList.component').then(m => m., )
  }
]),
        SourceListComponent
    ],
})
export class SourceListModule {}

