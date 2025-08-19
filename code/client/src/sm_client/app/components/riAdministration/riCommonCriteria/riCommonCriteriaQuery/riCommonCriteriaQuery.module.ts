import { RiCommonCriteriaQuery } from './riCommonCriteriaQuery.component';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { riCommonCriteriaQueryState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ RiCommonCriteriaQuery ],
  })

class RiCommonCriteriaQueryModule { }

