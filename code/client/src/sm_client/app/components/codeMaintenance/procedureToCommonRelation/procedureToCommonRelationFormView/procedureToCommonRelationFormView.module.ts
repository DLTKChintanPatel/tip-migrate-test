import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { procedureToCommonRelationFormViewState } from './procedureToCommonRelationFormView.state';
import { ProcedureToCommonRelationFormView } from './procedureToCommonRelationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { BrowserModule } from '@angular/platform-browser';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxTextBoxModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    CommonCriteriaFindFormModule,
    BrowserModule,
    UIRouterModule.forChild({
      states: [
        procedureToCommonRelationFormViewState
      ]
    }),
  ],
  declarations: [ProcedureToCommonRelationFormView]
})
class ProcedureToCommonRelationFormViewModule { }

export { ProcedureToCommonRelationFormViewModule };
