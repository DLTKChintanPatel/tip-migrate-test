import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
//
// MIGRATION: State import disabled
import { GenericCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module';
import { AssetFamilyList } from './assetFamilyList.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([
  {
    path: '',
  }
]),
        AssetFamilyList
    ],
})
export class AssetfamilylistModule {}