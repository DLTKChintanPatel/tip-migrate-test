import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmSkillLevelByPersonnelState } from ...;
import { TmSkillLevelByPersonnel } from './tmSkillLevelByPersonnel.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { PersonnelIdFindFormModule } from "../../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { DxCheckBoxModule } from "devextreme-angular";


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
        RouterModule
  ],
  declarations: [TmSkillLevelByPersonnel]
})
class TmSkillLevelByPersonnelModule { }

export { TmSkillLevelByPersonnelModule };
