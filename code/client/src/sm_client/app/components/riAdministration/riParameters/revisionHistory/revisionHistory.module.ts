import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./revisionHistory').then(m => m., )
  }
]),
        RevisionHistory
    ],
})
class RevisionHistoryModule { }

export { RevisionHistoryModule };
