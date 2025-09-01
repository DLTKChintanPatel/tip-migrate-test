// LINT_TAG 5242FA6317C43D56E56FB1461B555EA077AD7B3F27C5FDC100EF32A5CBBBEC0A

'use strict';
import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        //child modules
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./mdManufacturingPlanList.component').then(m => m., )
  }
]),
        MdManufacturingPlanListComponent
    ],
})

class MdManufacturingPlanListModule { }

export { MdManufacturingPlanListModule };

