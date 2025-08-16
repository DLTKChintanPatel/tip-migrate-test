import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { traceableElementTransactionsFormViewState } from './traceableElementTransactionsFormView.state';
import { TraceableElementTransactionsFormView } from './traceableElementTransactionsFormView.component';
import { GenericCodeMaintenanceFormViewModule } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { PartNumberFindFormModule } from '../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { WorkOrderFindFormModule } from '../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { OperationFindFormModule } from '../../../../common/findFormAngular/operationFindForm/operationFindForm.module';
import { LocationFindFormModule } from '../../../../common/findFormAngular/locationFindForm/locationFindForm.module';
import { WorkShiftFindFormModule } from '../../../../common/findFormAngular/workShiftFindForm/workShiftFindForm.module';
import { ProjectFindFormModule } from '../../../../common/findFormAngular/projectFindForm/projectFindForm.module';
import { WorkCenterFindFormModule } from '../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module';
import { FactoryFindFormModule } from '../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { RouteCodeFindFormModule } from '../../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module';
import { SupplierFindFormModule } from '../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { ReassigneeFindFormModule } from '../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';
import { DefectCodeFindFormModule } from '../../../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module';
import { AssetNumberFindFormModule } from '../../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { NonconformanceFindFormModule } from '../../../../common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module';
import { TipInfoDrilldownModule } from '../../../../common/tipInfoDrilldown/tipInfoDrilldown.module';
import { LinkedNcCreationPromptModule } from '../../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { TipDateFieldModule } from '../../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipQaUiModule } from '../../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module';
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
        traceableElementTransactionsFormViewState
      ]
    }),
    PartNumberFindFormModule,
    WorkOrderFindFormModule,
    OperationFindFormModule,
    LocationFindFormModule,
    WorkShiftFindFormModule,
    ProjectFindFormModule,
    WorkCenterFindFormModule,
    FactoryFindFormModule,
    RouteCodeFindFormModule,
    SupplierFindFormModule,
    ReassigneeFindFormModule,
    DefectCodeFindFormModule,
    AssetNumberFindFormModule,
    NonconformanceFindFormModule,
    TipInfoDrilldownModule,
    LinkedNcCreationPromptModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
    TipDateFieldModule,
    TipQaUiModule,
    GridModule
  ],
  declarations: [TraceableElementTransactionsFormView]
})
class TraceableElementTransactionsFormViewModule { }

export { TraceableElementTransactionsFormViewModule };
