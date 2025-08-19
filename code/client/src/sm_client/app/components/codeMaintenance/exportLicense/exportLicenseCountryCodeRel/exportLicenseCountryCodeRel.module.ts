import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { exportLicenseCountryCodeRelState } from ...;
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { ExportLicenseCountryCodeRel } from "./exportLicenseCountryCodeRel.component";
import { CountryCodeFindFormModule } from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DxTextBoxModule,
    CountryCodeFindFormModule,
    GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ExportLicenseCountryCodeRel]
})
class ExportLicenseCountryCodeRelModule { }

export { ExportLicenseCountryCodeRelModule };
