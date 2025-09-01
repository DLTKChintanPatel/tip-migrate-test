import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        SupplierFindFormModule,
        DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmAssociatedSuppliers').then(m => m., )
  }
]),
        DmAssociatedSuppliers
    ],
})
export class DmAssociatedSuppliersModule {}
