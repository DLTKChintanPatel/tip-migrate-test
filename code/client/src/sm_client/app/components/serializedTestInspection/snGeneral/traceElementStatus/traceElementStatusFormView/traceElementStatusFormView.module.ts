import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { traceElementStatusFormViewState } from './traceElementStatusFormView.state';
import { TraceElementStatusFormView } from './traceElementStatusFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { PartNumberFindFormModule } from '../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { WorkOrderFindFormModule } from '../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { OperationFindFormModule } from '../../../../common/findFormAngular/operationFindForm/operationFindForm.module';
import { FactoryFindFormModule } from '../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { LocationFindFormModule } from '../../../../common/findFormAngular/locationFindForm/locationFindForm.module';
import { WorkCenterFindFormModule } from '../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module';
import { TipDateFieldModule } from '../../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        traceElementStatusFormViewState
      ]
    }),
    PartNumberFindFormModule,
    WorkOrderFindFormModule,
    OperationFindFormModule,
    FactoryFindFormModule,
    LocationFindFormModule,
    WorkCenterFindFormModule,
    TipDateFieldModule,
    TipAttributeDirectivesModule,
    GridModule
  ],
  declarations: [TraceElementStatusFormView]
})
class TraceElementStatusFormViewModule { }

export { TraceElementStatusFormViewModule };
