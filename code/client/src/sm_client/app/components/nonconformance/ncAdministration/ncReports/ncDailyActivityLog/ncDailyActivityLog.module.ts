import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { ContractFindFormModule } from '../../../../common/findFormAngular/contractFindForm/contractFindForm.module';
import { FactoryFindFormModule } from '../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { LocationFindFormModule } from '../../../../common/findFormAngular/locationFindForm/locationFindForm.module';
import { LoginIdFindFormModule } from '../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { PartNumberFindFormModule } from '../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { ProgramFindFormModule } from '../../../../common/findFormAngular/programFindForm/programFindForm.module';
import { ProjectFindFormModule } from '../../../../common/findFormAngular/projectFindForm/projectFindForm.module';
import { TipDateFieldModule } from '../../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { NcDailyActivityLog }  from './ncDailyActivityLog.component';
import { ncDailyActivityLogState } from './ncDailyActivityLog.state';

@NgModule({
  imports: [
    TipDateFieldModule,
    FormsModule,
		TipTrimSpaceModule,
    LocationFindFormModule,
    PartNumberFindFormModule,
    ProgramFindFormModule,
    FactoryFindFormModule,
    ProjectFindFormModule,
    ContractFindFormModule,
    LoginIdFindFormModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ncDailyActivityLogState
      ]
    }),
  ],
  declarations: [ NcDailyActivityLog ],
  
})
class NcDailyActivityLogModule { }

export { NcDailyActivityLogModule };
