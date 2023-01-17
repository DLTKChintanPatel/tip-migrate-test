import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { IpTypeParams }  from './ipTypeParams.component';
import { ipTypeParamsState } from './ipTypeParams.state';
import { IpTypeParamsListModule } from './ipTypeParamsList/ipTypeParamsList.module';
import { IpTypeParamsActivationModule } from './ipTypeParamsActivation/ipTypeParamsActivation.module';
import { IpTypeParamsIntegrationModule } from './ipTypeParamsIntegration/ipTypeParamsIntegration.module';
import { IpTypeParamsCodeUsageModule } from './ipTypeParamsCodeUsage/ipTypeParamsCodeUsage.module';
import { IpTypeParamsValidationModule } from './ipTypeParamsValidation/ipTypeParamsValidation.module';
import { IpTypeParamsCriteriaModule } from './ipTypeParamsCriteria/ipTypeParamsCriteria.module';
import { IpTypeParamsDefaultModule } from './ipTypeParamsDefault/ipTypeParamsDefault.module';
import { IpTypeParamsCommentsModule } from './ipTypeParamsComments/ipTypeParamsComments.module';
import { IpTypeParamsReportSetupModule } from "./ipTypeParamsReportSetup/ipTypeParamsReportSetup.module";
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
    IpTypeParamsActivationModule,
    IpTypeParamsIntegrationModule,
    IpTypeParamsCodeUsageModule,
    IpTypeParamsValidationModule,
    IpTypeParamsCriteriaModule,
    IpTypeParamsDefaultModule,
    IpTypeParamsCommentsModule,
    IpTypeParamsReportSetupModule
    // IpTypeParamsUiConfigModule,
  ],
  declarations: [ IpTypeParams ],
  entryComponents: []
})
class IpTypeParamsModule { }

export { IpTypeParamsModule };
