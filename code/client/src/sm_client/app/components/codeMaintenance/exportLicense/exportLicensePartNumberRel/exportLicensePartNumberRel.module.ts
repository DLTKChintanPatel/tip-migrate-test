import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { exportLicensePartNumberRelState } from './exportLicensePartNumberRel.state';
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { DefectCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { ExportLicensePartNumberRel } from "./exportLicensePartNumberRel.component";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { FormsModule } from "@angular/forms";
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    GridModule,
    CommonModule,
    DxTextBoxModule,
    DefectCodeFindFormModule,
    PartNumberFindFormModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        exportLicensePartNumberRelState
      ]
    }),
  ],
  declarations: [ExportLicensePartNumberRel]
})
class ExportLicensePartNumberRelModule { }

export { ExportLicensePartNumberRelModule };
