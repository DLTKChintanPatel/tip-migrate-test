import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ApqTrackingReport } from "./apqTrackingReport.component";
import {PartNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {CommodityFindFormModule} from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module";
import {PoNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import {SupplierFindFormModule} from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import {CustomerFindFormModule} from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import {ContractFindFormModule} from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import {ProjectFindFormModule} from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import {ProgramFindFormModule} from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import {ModelNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module";
import {PartCriticalityFindFormModule} from "src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import {ProductGroupFindFormModule} from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import {ReassigneeFindFormModule} from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import {TipDownloadFileModule} from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import {FormsModule} from "@angular/forms";
import {BrowserModule} from "@angular/platform-browser";
import {TipDateFieldModule} from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import {LoginIdFindFormModule} from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        PartNumberFindFormModule,
        CommodityFindFormModule,
        PoNumberFindFormModule,
        SupplierFindFormModule,
        CustomerFindFormModule,
        ContractFindFormModule,
        ProjectFindFormModule,
        ProgramFindFormModule,
        ModelNumberFindFormModule,
        PartCriticalityFindFormModule,
        ProductGroupFindFormModule,
        ReassigneeFindFormModule,
        TipDownloadFileModule,
        LoginIdFindFormModule,
        ApqTrackingReport
    ],
})

export class ApqTrackingReportModule {};