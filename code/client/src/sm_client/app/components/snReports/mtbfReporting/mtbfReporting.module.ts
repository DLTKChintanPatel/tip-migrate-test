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
import { MtbfReporting } from './mtbfReporting.component';
import { CommonModule } from '@angular/common';
import { CommodityFindFormModule } from '../../common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { PartCriticalityFindFormModule } from '../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module';
import { PartNumberFindFormModule } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { ProgramFindFormModule } from '../../common/findFormAngular/programFindForm/programFindForm.module';
import { ModelNumberFindFormModule } from '../../common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module';
import { ProductGroupFindFormModule } from '../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module';
import { TipDateFieldModule } from '../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipDownloadFileModule } from '../../tipBasicComponents/tip-download-file/tip-download-file.module';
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
        RouterModule.forChild([]),
        MtbfReporting
    ],
})
class MtbfReportingModule { }

export { MtbfReportingModule };
