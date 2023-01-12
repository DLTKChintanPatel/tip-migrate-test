import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { exportLicenseCountryCodeRelState } from './exportLicenseCountryCodeRel.state';
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { DefectCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { ExportLicenseCountryCodeRel } from "./exportLicenseCountryCodeRel.component";
import { CountryCodeFindFormModule } from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DxTextBoxModule,
    DefectCodeFindFormModule,
    CountryCodeFindFormModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        exportLicenseCountryCodeRelState
      ]
    }),
  ],
  declarations: [ExportLicenseCountryCodeRel]
})
class ExportLicenseCountryCodeRelModule { }

export { ExportLicenseCountryCodeRelModule };
