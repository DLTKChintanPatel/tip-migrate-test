import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommonModule } from '@angular/common';
import { CommodityFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { PartCriticalityFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module';
import { PartNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { ProgramFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module';
import { ModelNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module';
import { ProductGroupFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipDownloadFileModule } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        TipDownloadFileModule,
        PartNumberFindFormModule,
        ProgramFindFormModule,
        PartCriticalityFindFormModule,
        CommodityFindFormModule,
        ModelNumberFindFormModule,
        ProductGroupFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./mtbfReporting').then(m => m., )
  }
]),
        MtbfReporting
    ],
})
class MtbfReportingModule { }

export { MtbfReportingModule };
