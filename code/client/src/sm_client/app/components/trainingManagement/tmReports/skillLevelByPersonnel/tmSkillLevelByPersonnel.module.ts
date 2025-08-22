import { NgModule  } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { RouterModule } from "@angular/router";
import { TmSkillLevelByPersonnel } from './tmSkillLevelByPersonnel.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { PersonnelIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { SkillLevelFindFormModule } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { DxCheckBoxModule } from 'devextreme-angular';
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        TipDownloadFileModule,
        LoginIdFindFormModule,
        PersonnelIdFindFormModule,
        SkillLevelFindFormModule,
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmSkillLevelByPersonnel
    ],
})
class TmSkillLevelByPersonnelModule { }

export { TmSkillLevelByPersonnelModule };
