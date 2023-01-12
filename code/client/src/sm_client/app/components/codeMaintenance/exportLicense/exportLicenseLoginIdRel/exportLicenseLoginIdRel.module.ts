import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { exportLicenseLoginIdRelState } from './exportLicenseLoginIdRel.state';
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { DefectCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { ExportLicenseLoginIdRel } from "./exportLicenseLoginIdRel.component";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DxTextBoxModule,
    DefectCodeFindFormModule,
    LoginIdFindFormModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        exportLicenseLoginIdRelState
      ]
    }),
  ],
  declarations: [ExportLicenseLoginIdRel]
})
class ExportLicenseLoginIdRelModule { }

export { ExportLicenseLoginIdRelModule };
