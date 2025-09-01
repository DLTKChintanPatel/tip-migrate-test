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
import { CountryCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
    imports: [
        GridModule,
        CommonModule,
        DxTextBoxModule,
        CountryCodeFindFormModule,
        GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./exportLicenseCountryCodeRel').then(m => m., )
  }
]),
        ExportLicenseCountryCodeRel
    ],
})
class ExportLicenseCountryCodeRelModule { }

export { ExportLicenseCountryCodeRelModule };
