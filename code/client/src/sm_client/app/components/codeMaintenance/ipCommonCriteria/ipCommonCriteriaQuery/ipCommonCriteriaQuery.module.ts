import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { ipCommonCriteriaQueryState } from './ipCommonCriteriaQuery.state';
import { IpCommonCriteriaQuery } from './ipCommonCriteriaQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { DefectLocationFindFormModule } from "../../../common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { CommonCriteriaFindFormModule } from "../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import { CriteriaClassCodeFindFormModule } from "../../../common/findFormAngular/criteriaClassCodeFindForm/criteriaClassCodeFindForm.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    DxCheckBoxModule,
    FormsModule,
		TipTrimSpaceModule,
    DefectLocationFindFormModule,
    LoginIdFindFormModule,
    SkillLevelFindFormModule,
    CommonCriteriaFindFormModule,
    CriteriaClassCodeFindFormModule,
    TipAttributeDirectivesModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        ipCommonCriteriaQueryState
      ]
    }),
  ],
  declarations: [IpCommonCriteriaQuery]
})
class IpCommonCriteriaQueryModule { }

export { IpCommonCriteriaQueryModule };
