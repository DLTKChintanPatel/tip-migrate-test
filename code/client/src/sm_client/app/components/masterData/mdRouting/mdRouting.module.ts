// LINT_TAG 843AB7D5408A9B89C5D447064D60CA2D499103C2B1C89518CCFE6739072B1313
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FindFormModule } from "../../common/findFormAngular/genericFindForm/findForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { MdRoutingComponent } from "./mdRouting.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdRoutingState } from ...;
import { MdRoutingListModule } from "./mdRoutingList/mdRoutingList.module";
import { MdRoutingOpStepModule } from "./mdRoutingOpStep/mdRoutingOpStep.module";
import { MdRoutingQueryModule } from "./mdRoutingQuery/mdRoutingQuery.module";
import { MdRoutingRouteModule } from "./mdRoutingRoute/mdRoutingRoute.module";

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
      MdRoutingRouteModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [MdRoutingComponent]
  })

class MdRoutingModule { }

export { MdRoutingModule };
