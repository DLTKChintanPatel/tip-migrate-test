// LINT_TAG F26D4B5A8AC21EA2CB159FFE29BCCE09B7A1CB1C28F283D6AD5B614874B03F52
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FindFormModule } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        FindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./spcPastResultsList.component').then(m => m., )
  }
]),
        SpcPastResultsListComponent
    ],
})

class SpcPastResultsListModule { }

export { SpcPastResultsListModule };
