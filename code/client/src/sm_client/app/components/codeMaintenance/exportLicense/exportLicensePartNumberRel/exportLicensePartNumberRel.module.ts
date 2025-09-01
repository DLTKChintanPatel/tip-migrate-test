import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { FormsModule } from "@angular/forms";
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
    imports: [
        FormsModule,
        GridModule,
        CommonModule,
        DxTextBoxModule,
        PartNumberFindFormModule,
        GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./exportLicensePartNumberRel').then(m => m., )
  }
]),
        ExportLicensePartNumberRel
    ],
})
class ExportLicensePartNumberRelModule { }

export { ExportLicensePartNumberRelModule };
