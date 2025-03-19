import { RiCommonCriteriaQuery } from './riCommonCriteriaQuery.component';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { riCommonCriteriaQueryState } from "./riCommonCriteriaQuery.state";
import { CommonCriteriaFindFormModule } from "../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { CriteriaClassCodeFindFormModule } from "../../../common/findFormAngular/criteriaClassCodeFindForm/criteriaClassCodeFindForm.module";
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    GridModule,
    CommonCriteriaFindFormModule,
    LoginIdFindFormModule,
    SkillLevelFindFormModule,
    CriteriaClassCodeFindFormModule,
    DxCheckBoxModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
        states: [
        riCommonCriteriaQueryState
        ]
    }),
    ],
    declarations: [ RiCommonCriteriaQuery ],
  })

class RiCommonCriteriaQueryModule { }

export { RiCommonCriteriaQueryModule };