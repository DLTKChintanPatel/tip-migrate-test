import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { IpTypeParams }  from './ipTypeParams.component';
import { ipTypeParamsState } from './ipTypeParams.state';
import { IpTypeParamsListModule } from './ipTypeParamsList/ipTypeParamsList.module';
// import { IpTypeParamsActivationModule } from './ipTypeParamsActivation/ipTypeParamsActivation.module';
// import { IpTypeParamsIntegrationModule } from './ipTypeParamsIntegration/ipTypeParamsIntegration.module';
// import { IpTypeParamsCodeUsageModule } from './ipTypeParamsCodeUsage/ipTypeParamsCodeUsage.module';
// import { IpTypeParamsPopupModule } from './ipTypeParamsPopup/ipTypeParamsPopup.module';
// import { IpTypeParamsValidationModule } from './ipTypeParamsValidation/ipTypeParamsValidation.module';
// import { IpTypeParamsVoidRevReassignModule } from './ipTypeParamsVoidRevReassign/ipTypeParamsVoidRevReassign.module';
// import { IpTypeParamsNotificationsModule } from './ipTypeParamsNotifications/ipTypeParamsNotifications.module';
// import { IpTypeParamsCommentsModule } from './ipTypeParamsComments/ipTypeParamsComments.module';
// import { IpTypeParamsHistoryModule } from './ipTypeParamsHistory/ipTypeParamsHistory.module';
// import { IpTypeParamsApprovalGroupModule } from './ipTypeParamsApprovalGroup/ipTypeParamsApprovalGroup.module';
// import { IpTypeParamsTaskPlanTemplateModule } from "./ipTypeParamsTaskPlanTemplate/ipTypeParamsTaskPlanTemplate.module"; 
// import { IpTypeParamsCaTypeRelationModule } from "./ipTypeParamsCaTypeRelation/ipTypeParamsCaTypeRelation.module"; 
// import { IpTypeParamsProcessReportTypeRelationModule } from "./ipTypeParamsProcessReportTypeRelation/ipTypeParamsProcessReportTypeRelation.module"; 
// import { IpTypeParamsCauseCodeRelationModule } from "./ipTypeParamsCauseCodeRelation/ipTypeParamsCauseCodeRelation.module";
// import { IpTypeParamsDefectCodeRelationModule } from "./ipTypeParamsDefectCodeRelation/ipTypeParamsDefectCodeRelation.module";
// import { IpTypeParamsDispCodeRelationModule } from "./ipTypeParamsDispCodeRelation/ipTypeParamsDispCodeRelation.module";
// import { IpTypeParamsUiConfigModule } from './ipTypeParamsUiConfig/ipTypeParamsUiConfig.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsState
      ]
    }),
    IpTypeParamsListModule,
    // IpTypeParamsActivationModule,
    // IpTypeParamsIntegrationModule,
    // IpTypeParamsCodeUsageModule,
    // IpTypeParamsPopupModule,
    // IpTypeParamsValidationModule,
    // IpTypeParamsVoidRevReassignModule,
    // IpTypeParamsNotificationsModule,
    // IpTypeParamsCommentsModule,
    // IpTypeParamsHistoryModule,
    // IpTypeParamsApprovalGroupModule,
    // IpTypeParamsTaskPlanTemplateModule,
    // IpTypeParamsCaTypeRelationModule,
    // IpTypeParamsProcessReportTypeRelationModule,
    // IpTypeParamsCauseCodeRelationModule,
    // IpTypeParamsDefectCodeRelationModule,
    // IpTypeParamsDispCodeRelationModule,
    // IpTypeParamsUiConfigModule,
  ],
  declarations: [ IpTypeParams ],
  entryComponents: []
})
class IpTypeParamsModule { }

export { IpTypeParamsModule };
