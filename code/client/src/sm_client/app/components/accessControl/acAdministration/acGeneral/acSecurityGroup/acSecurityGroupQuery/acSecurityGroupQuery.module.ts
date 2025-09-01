import { CommonModule } from "@angular/common";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
import { DxCheckBoxModule } from 'devextreme-angular';
// LINT_TAG 1196AF6BF82B72FBC7F414E6CA185110C913B3C0BE65472144ADED9FD2BD4083

// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        FindFormModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./acSecurityGroupQuery.component').then(m => m., )
  }
]),
        AcSecurityGroupQueryComponent
    ],
})

class AcSecurityGroupQueryModule { }

export { AcSecurityGroupQueryModule };
