import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { gageRRAngularState } from './gageRRAngular.state';
import { GageRRAngular } from "./gageRRAngular.component";
import { GageRRQueryAngularModule } from "./gageRRQueryAngular/gageRRQueryAngular.module";
import { GageRRListAngularModule } from "./gageRRListAngular/gageRRListAngular.module";
import { GageRRAnalysisAngularModule } from "./gageRRAnalysisAngular/gageRRAnalysisAngular.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { FormsModule } from "@angular/forms";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRAngularState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
        GageRRQueryAngularModule,
        GageRRListAngularModule,
        GageRRAnalysisAngularModule,
        CustomerFindFormModule,
        AssetNumberFindFormModule,
        AssetFamilyFindFormModule,
        PartNumberFindFormModule,
        FormsModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        TipAttributeDirectivesModule,
        TipDownloadFileModule
    ],
    declarations: [ GageRRAngular ]
})

export class GageRRAngularModule {};