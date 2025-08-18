import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { IpTypeParams }  from './ipTypeParams.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ipTypeParamsState } from ...;
import { IpTypeParamsListModule } from './ipTypeParamsList/ipTypeParamsList.module';
import { IpTypeParamsActivationModule } from './ipTypeParamsActivation/ipTypeParamsActivation.module';
import { IpTypeParamsIntegrationModule } from './ipTypeParamsIntegration/ipTypeParamsIntegration.module';
import { IpTypeParamsCodeUsageModule } from './ipTypeParamsCodeUsage/ipTypeParamsCodeUsage.module';
import { IpTypeParamsValidationModule } from './ipTypeParamsValidation/ipTypeParamsValidation.module';
import { IpTypeParamsCriteriaModule } from './ipTypeParamsCriteria/ipTypeParamsCriteria.module';
import { IpTypeParamsDefaultModule } from './ipTypeParamsDefault/ipTypeParamsDefault.module';
import { IpTypeParamsCommentsModule } from './ipTypeParamsComments/ipTypeParamsComments.module';
import { IpTypeParamsReportSetupModule } from "./ipTypeParamsReportSetup/ipTypeParamsReportSetup.module";
import { IpTypeParamsUiConfigModule } from './ipTypeParamsUiConfig/ipTypeParamsUiConfig.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    IpTypeParamsListModule,
    IpTypeParamsActivationModule,
    IpTypeParamsIntegrationModule,
    IpTypeParamsCodeUsageModule,
    IpTypeParamsValidationModule,
    IpTypeParamsCriteriaModule,
    IpTypeParamsDefaultModule,
    IpTypeParamsCommentsModule,
    IpTypeParamsReportSetupModule,
    IpTypeParamsUiConfigModule,
  ],
  declarations: [ IpTypeParams ],
  
})
class IpTypeParamsModule { }

export { IpTypeParamsModule };
