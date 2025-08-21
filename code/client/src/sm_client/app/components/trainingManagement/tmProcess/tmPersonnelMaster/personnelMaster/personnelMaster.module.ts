import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CommonModule } from '@angular/common';
import { TipInfoDrilldownModule } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';
import { PersonnelMasterComponent } from './personnelMaster.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        PersonnelMasterComponent
    ],
})
export class PersonnelMasterModule {}
