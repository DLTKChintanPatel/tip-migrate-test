// LINT_TAG 843AB7D5408A9B89C5D447064D60CA2D499103C2B1C89518CCFE6739072B1313
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { MdRoutingListModule } from "./mdRoutingList/mdRoutingList.module";
import { MdRoutingOpStepModule } from "./mdRoutingOpStep/mdRoutingOpStep.module";
import { MdRoutingQueryModule } from "./mdRoutingQuery/mdRoutingQuery.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        FindFormModule,
        MdRoutingListModule,
        MdRoutingOpStepModule,
        MdRoutingQueryModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./mdRouting.component').then(m => m.MdRoutingListModule)
  }
]),
        MdRoutingComponent
    ],
})

class MdRoutingModule { }

export { MdRoutingModule };
