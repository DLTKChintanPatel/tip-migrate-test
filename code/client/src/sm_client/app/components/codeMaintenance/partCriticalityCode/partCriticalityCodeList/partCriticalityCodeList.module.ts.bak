import { NgModule  } from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router disabled during Angular Router migration
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./partCriticalityCodeList').then(m => m.Component)
  }
]),
        PartCriticalityCodeList
    ],
})

class PartCriticalityCodeListModule { }

export { PartCriticalityCodeListModule };