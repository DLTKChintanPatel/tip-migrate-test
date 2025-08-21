'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanRoutingRouteComponent } from "./mdManufacturingPlanRoutingRoute.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      //child modules
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [MdManufacturingPlanRoutingRouteComponent],
  })

class MdManufacturingPlanRoutingRouteModule { }

export { MdManufacturingPlanRoutingRouteModule };

