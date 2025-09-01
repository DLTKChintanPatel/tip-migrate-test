import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../guards/module-access.guard';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TcmHostInventoryListModule } from './tcmHostInventoryList/tcmHostInventoryList.module';

@NgModule({
    imports: [
        CommonModule,
        TcmHostInventoryListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./tcmHostInventory').then(m => m.TcmHostInventoryListModule),
    children: []
  }
]),
        TcmHostInventory
    ],
})

export class TcmHostInventoryModule {};