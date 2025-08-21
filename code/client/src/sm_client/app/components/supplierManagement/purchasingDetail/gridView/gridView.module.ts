import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridView } from "./gridView.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";

@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        GridModule,FormsModule,
        RouteCodeFindFormModule
    ],
    declarations: [ GridView ],})

export class GridViewModule {};