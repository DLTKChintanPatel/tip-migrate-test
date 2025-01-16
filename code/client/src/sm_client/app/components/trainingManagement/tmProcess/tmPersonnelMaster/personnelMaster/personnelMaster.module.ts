import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from '@angular/common';
import { TipInfoDrilldownModule } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';
import { PersonnelMasterComponent } from './personnelMaster.component';
import { personnelMasterState } from './personnelMaster.state';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { PersonnelClassFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/personnelClassFindForm/personnelClassFindForm.module';
import { PersonnelTypeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/personnelTypeFindForm/personnelTypeFindForm.module';
import { WorkCenterFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipInfoDrilldownModule,
    LoginIdFindFormModule,
    PersonnelClassFindFormModule,
    PersonnelTypeFindFormModule,
    WorkCenterFindFormModule,
    DxHtmlEditorModule,
    TipAttributeDirectivesModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        personnelMasterState
      ]
    }),
  ],
  declarations: [PersonnelMasterComponent]
})
class PersonnelMasterModule { }

export { PersonnelMasterModule };
