import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmSkillsExpirationState } from './tmSkillsExpiration.state';
import { TmSkillsExpiration } from './tmSkillsExpiration.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { PersonnelIdFindFormModule } from '../../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module';
import { SkillLevelFindFormModule } from '../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { CommonModule } from '@angular/common';
import { TipDownloadFileModule } from '../../../tipBasicComponents/tip-download-file/tip-download-file.module';
import { TipDateFieldModule } from '../../../tipBasicComponents/tip-date-field/tip-date-field.module';


@NgModule({
  imports: [
    TipDateFieldModule,
    TipDownloadFileModule,
    CommonModule,
    LoginIdFindFormModule,
    PersonnelIdFindFormModule,
    SkillLevelFindFormModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        tmSkillsExpirationState
      ]
    }),
  ],
  declarations: [TmSkillsExpiration]
})
class TmSkillsExpirationModule { }

export { TmSkillsExpirationModule };
