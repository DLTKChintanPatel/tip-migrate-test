import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { SfeQueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/sfe-query-builder/sfe-query-builder.module";
import { TipConditionFormatModule } from "src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        SfeQueryBuilderModule,
        FormsModule,
        TipConditionFormatModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./sfeList.component').then(m => m., )
  }
]),
        SfeListComponent
    ],
    exports: [
        ],
})
export class SfeListModule {}
