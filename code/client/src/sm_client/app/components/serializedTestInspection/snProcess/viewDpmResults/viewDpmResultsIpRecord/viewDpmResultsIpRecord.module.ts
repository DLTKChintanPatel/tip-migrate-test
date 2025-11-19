import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

// MIGRATION: ViewDpmResultsIpRecord component is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        CommonModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
    ],
})
export class ViewdpmresultsiprecordModule {}