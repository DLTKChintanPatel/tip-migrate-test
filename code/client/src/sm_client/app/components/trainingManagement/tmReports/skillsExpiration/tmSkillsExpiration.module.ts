import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TmSkillsExpiration } from './tmSkillsExpiration.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { PersonnelIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module';
import { SkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { CommonModule } from '@angular/common';
import { TipDownloadFileModule } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmSkillsExpiration
    ],
})
class TmSkillsExpirationModule { }

export { TmSkillsExpirationModule };
