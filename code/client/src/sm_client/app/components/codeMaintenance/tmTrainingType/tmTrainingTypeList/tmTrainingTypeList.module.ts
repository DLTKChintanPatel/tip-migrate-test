import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// Removed incorrect import - GenericCodeMaintenanceListModule should come from proper module path

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./tmTrainingTypeList').then(m => m.Component)
  }
]),
        TmTrainingTypeList
    ],
    exports: []
})
export class TmTrainingTypeListModule {}
