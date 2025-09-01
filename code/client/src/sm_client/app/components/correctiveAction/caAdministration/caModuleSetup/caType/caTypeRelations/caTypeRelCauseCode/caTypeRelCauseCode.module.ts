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
// CauseCodeFindFormModule import removed - was empty class from component file

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        // CauseCodeFindFormModule removed - was empty class, not real NgModule
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./caTypeRelCauseCode').then(m => m., )
  }
]),
        // CaTypeRelCauseCode removed - standalone component
    ]
})
export class CaTypeRelCauseCodeModule {}
