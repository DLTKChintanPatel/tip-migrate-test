// // LINT_TAG 98B95E9F59D00B20F628E9E3F605EFAEDC2EF53DF1D105873B718CA405F5E8F9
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
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { RouteCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { MdManufacturingPlanRoutingRouteModule } from "./mdManufacturingPlanRoutingRoute/mdManufacturingPlanRoutingRoute.module";
import { MdManufacturingPlanRoutingOpStepModule } from "./mdManufacturingPlanRoutingOpStep/mdManufacturingPlanRoutingOpStep.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        OperationFindFormModule,
        RouteCodeFindFormModule,
        //child modules
        MdManufacturingPlanRoutingRouteModule,
        MdManufacturingPlanRoutingOpStepModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./mdManufacturingPlanRouting.component').then(m => m.MdManufacturingPlanRoutingRouteModule)
  }
]),
        MdManufacturingPlanRoutingComponent
    ],
})

class MdManufacturingPlanRoutingModule { }

export { MdManufacturingPlanRoutingModule };
