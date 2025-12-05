import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { IpTypeParams }  from './ipTypeParams.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { IptypeparamslistModule } from './ipTypeParamsList/ipTypeParamsList.module';
import { IptypeparamsactivationModule } from './ipTypeParamsActivation/ipTypeParamsActivation.module';
import { IptypeparamsintegrationModule } from './ipTypeParamsIntegration/ipTypeParamsIntegration.module';
import { IptypeparamscodeusageModule } from './ipTypeParamsCodeUsage/ipTypeParamsCodeUsage.module';
import { IptypeparamsvalidationModule } from './ipTypeParamsValidation/ipTypeParamsValidation.module';
import { IptypeparamscriteriaModule } from './ipTypeParamsCriteria/ipTypeParamsCriteria.module';
import { IptypeparamsdefaultModule } from './ipTypeParamsDefault/ipTypeParamsDefault.module';
import { IptypeparamscommentsModule } from './ipTypeParamsComments/ipTypeParamsComments.module';
import { IptypeparamsreportsetupModule } from "./ipTypeParamsReportSetup/ipTypeParamsReportSetup.module";
import { IpTypeParamsUiConfigModule } from './ipTypeParamsUiConfig/ipTypeParamsUiConfig.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        IptypeparamslistModule,
        IptypeparamsactivationModule,
        IptypeparamsintegrationModule,
        IptypeparamscodeusageModule,
        IptypeparamsvalidationModule,
        IptypeparamscriteriaModule,
        IptypeparamsdefaultModule,
        IptypeparamscommentsModule,
        IptypeparamsreportsetupModule,
        IpTypeParamsUiConfigModule,
        IpTypeParams
    ],
})
class IpTypeParamsModule { }

export { IpTypeParamsModule };
