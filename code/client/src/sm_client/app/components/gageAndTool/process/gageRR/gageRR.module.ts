import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GageRR } from "./gageRR.component";
import { GageRRQueryModule } from "./gageRRQuery/gageRRQuery.module";
import { GageRRListModule } from "./gageRRList/gageRRList.module";
import { GageRRAnalysisModule } from "./gageRRAnalysis/gageRRAnalysis.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { FormsModule } from "@angular/forms";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { TipDownloadFileModule } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        GenericCodeMaintenanceTabsModule,
        GageRRQueryModule,
        GageRRListModule,
        GageRRAnalysisModule,
        CustomerFindFormModule,
        AssetNumberFindFormModule,
        AssetFamilyFindFormModule,
        PartNumberFindFormModule,
        FormsModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        TipAttributeDirectivesModule,
        TipDownloadFileModule
    ],
    declarations: [ GageRR ],})

export class GageRRModule {};