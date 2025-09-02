import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericHistoryModule } from '../../tipTypeParameterComponents/genericHistory/genericHistory.module';

@NgModule({
    imports: [
        CommonModule,
        GenericHistoryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./ncActionHistory.component').then(m => m.Component)
  }
]),
        NcActionHistoryComponent
    ],
    exports: [
        ],
})
export class NcActionHistoryModule {}