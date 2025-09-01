import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        LoginIdFindFormModule,
        GridModule,
        DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./riWarningRecipient').then(m => m., )
  }
]),
        RiWarningRecipient
    ],
})
class RiWarningRecipientModule { }

export { RiWarningRecipientModule };