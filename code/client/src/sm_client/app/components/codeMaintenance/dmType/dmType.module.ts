import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { DmType }  from './dmType.component';
import { dmTypeState } from './dmType.state';
import { DmTypeActivationModule } from "./dmTypeActivation/dmTypeActivation.module";
import { DmTypeApprovalGroupModule } from "./dmTypeApprovalGroup/dmTypeApprovalGroup.module";
import { DmTypeCategoryRelationModule } from "./dmTypeCategoryRelation/dmTypeCategoryRelation.module";
import { DmTypeCodeUsageModule } from "./dmTypeCodeUsage/dmTypeCodeUsage.module";
import { DmTypeCommentsModule } from "./dmTypeComments/dmTypeComments.module";
import { DmTypeEscalationModule } from "./dmTypeEscalation/dmTypeEscalation.module";
import { DmTypeHistoryModule } from "./dmTypeHistory/dmTypeHistory.module";
import { DmTypeIntegrationModule } from "./dmTypeIntegration/dmTypeIntegration.module";
import { DmTypeListModule } from "./dmTypeList/dmTypeList.module";
import { DmTypeValidationModule } from "./dmTypeValidation/dmTypeValidation.module";
import { DmTypeVoidRevReassignModule } from "./dmTypeVoidRevReassign/dmTypeVoidRevReassign.module";
import { DmTypeUiConfigModule } from "./dmTypeUiConfig/dmTypeUiConfig.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        dmTypeState
      ]
    }),
    DmTypeVoidRevReassignModule,
    DmTypeValidationModule,
    DmTypeListModule,
    DmTypeIntegrationModule,
    DmTypeHistoryModule,
    DmTypeEscalationModule,
    DmTypeCommentsModule,
    DmTypeCodeUsageModule,
    DmTypeCategoryRelationModule,
    DmTypeApprovalGroupModule,
    DmTypeActivationModule,
    DmTypeUiConfigModule
  ],
  declarations: [ DmType ],
  entryComponents: []
})
class DmTypeModule { }

export { DmTypeModule };
