import { NgModule  } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxCheckBoxModule } from 'devextreme-angular';
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./motdList').then(m => m., )
  }
]),
        MotdList
    ],
})

export class MotdListModule {};