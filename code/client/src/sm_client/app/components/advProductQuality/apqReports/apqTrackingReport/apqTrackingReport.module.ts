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
import {PartNumberFindFormModule} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {CommodityFindFormModule} from "../../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import {PoNumberFindFormModule} from "../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import {SupplierFindFormModule} from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import {CustomerFindFormModule} from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import {ContractFindFormModule} from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import {ProjectFindFormModule} from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import {ProgramFindFormModule} from "../../../common/findFormAngular/programFindForm/programFindForm.module";
import {ModelNumberFindFormModule} from "../../../common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module";
import {PartCriticalityFindFormModule} from "../../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import {ProductGroupFindFormModule} from "../../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import {ReassigneeFindFormModule} from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import {TipDownloadFileModule} from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import {FormsModule} from "@angular/forms";
import {BrowserModule} from "@angular/platform-browser";
import {TipDateFieldModule} from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";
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
        LoginIdFindFormModule
    ],
    declarations: [ ApqTrackingReport ],})

export class ApqTrackingReportModule {};