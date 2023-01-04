import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { caVoidQueryState } from './caVoidQuery.state';
import { CaVoidQuery } from './caVoidQuery.component';
import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

import { WorkOrderFindFormModule } from '../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { PartNumberFindFormModule } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { SupplierFindFormModule } from '../../common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { CommodityFindFormModule } from '../../common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { CorrectiveActionFindFormModule } from '../../common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module';
import { ReassigneeFindFormModule } from '../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipQaUiModule,
    WorkOrderFindFormModule,
    PartNumberFindFormModule,
    SupplierFindFormModule,
    CommodityFindFormModule,
    CorrectiveActionFindFormModule,
    ReassigneeFindFormModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        caVoidQueryState
      ]
    }),
  ],
  declarations: [CaVoidQuery]
})
class CaVoidQueryModule { }

export { CaVoidQueryModule };
