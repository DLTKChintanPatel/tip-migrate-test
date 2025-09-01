// LINT_TAG 78C2E21058A1C2D119FBCA6300FFDDE92DCC3D0492E4D3E278F1AE69CBD71685
'use strict';
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
import { SpcPastResultsListModule } from "./spcPastResultsList/spcPastResultsList.module";
import { SpcPastResultsQueryModule } from "./spcPastResultsQuery/spcPastResultsQuery.module";
import { SpcPastResultsDetailsModule } from './spcPastResultsDetails/spcPastResultsDetails.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        FindFormModule,
        SpcPastResultsQueryModule,
        SpcPastResultsListModule,
        SpcPastResultsDetailsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./spcPastResults.component').then(m => m.SpcPastResultsListModule)
  }
]),
        SpcPastResultsComponent
    ],
})

class SpcPastResultsModule { }

export { SpcPastResultsModule };
