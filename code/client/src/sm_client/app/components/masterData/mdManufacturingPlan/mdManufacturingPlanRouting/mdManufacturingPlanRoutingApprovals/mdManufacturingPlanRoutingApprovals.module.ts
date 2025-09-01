// // // LINT_TAG C8C48B36947AB5B912D81DEF97B50EF95FBE68B01522D51F6DC4CB7386B47C1D
'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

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
    loadComponent: () => import('./mdManufacturingPlanRoutingApprovals.component').then(m => m., )
  }
]),
        MdManufacturingPlanRoutingApprovalsComponent
    ],
})

class MdManufacturingPlanRoutingApprovalsModule { }

export { MdManufacturingPlanRoutingApprovalsModule };

