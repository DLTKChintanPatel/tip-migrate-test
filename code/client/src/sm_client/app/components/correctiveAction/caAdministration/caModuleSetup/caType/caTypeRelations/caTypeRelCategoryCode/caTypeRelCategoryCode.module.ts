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
// CategoryCodeFindFormModule import removed - was empty class from component file

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        // CategoryCodeFindFormModule removed - was empty class, not real NgModule
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./caTypeRelCategoryCode').then(m => m., )
  }
]),
        // CaTypeRelCategoryCode removed - standalone component
    ],
    declarations: [
        // No declarations - standalone components managed separately
    ],
    exports: [
        // No exports - standalone components used directly
    ]
})
export class CaTypeRelCategoryCodeModule { }
