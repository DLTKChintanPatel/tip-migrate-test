import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from '@angular/common';
import { IpFai } from './ipFai.component';
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from '@uirouter/angular';
// MIGRATION: State files will be converted to Angular Router routes
// import { ipFaiState } from ...;
import { PartNumberFindFormModule } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { WorkOrderFindFormModule } from '../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { FormsModule } from '@angular/forms';
import { TipDateFieldModule } from '../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipDownloadFileModule } from '../../../tipBasicComponents/tip-download-file/tip-download-file.module';



@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    PartNumberFindFormModule,
    WorkOrderFindFormModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [IpFai]

})
class IpFaiModule { }
export { IpFaiModule }
