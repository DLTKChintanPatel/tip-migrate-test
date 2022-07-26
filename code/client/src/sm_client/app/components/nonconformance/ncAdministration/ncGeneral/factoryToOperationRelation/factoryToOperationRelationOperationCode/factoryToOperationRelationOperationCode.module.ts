import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { factoryToOperationRelationOperationCodeState } from './factoryToOperationRelationOperationCode.state';
import { FactoryToOperationRelationOperationCode } from './factoryToOperationRelationOperationCode.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { OperationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    OperationFindFormModule,
    DxTextBoxModule,
    GridModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        factoryToOperationRelationOperationCodeState
      ]
    }),
  ],
  declarations: [FactoryToOperationRelationOperationCode]
})
class FactoryToOperationRelationOperationCodeModule { }

export { FactoryToOperationRelationOperationCodeModule };
