import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaTypeRelCorrectiveAction } from "./caTypeRelCorrectiveAction.component";
import { CaCodeFindFormModule } from './caTypeRelCorrectiveAction.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        CaCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        CaTypeRelCorrectiveAction
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class CaTypeRelCorrectiveActionModule { }

export { CaTypeRelCorrectiveActionModule };
