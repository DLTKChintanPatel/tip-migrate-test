import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { traceElementStatusFormViewState } from './traceElementStatusFormView.state';
import { TraceElementStatusFormView } from './traceElementStatusFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { PartNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { WorkOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { OperationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module';
import { FactoryFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { LocationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module';
import { WorkCenterFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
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
