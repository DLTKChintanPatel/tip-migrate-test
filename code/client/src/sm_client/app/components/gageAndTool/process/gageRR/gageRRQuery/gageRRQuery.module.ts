import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRQueryState } from "./gageRRQuery.state";
import { GageRRQuery } from "./gageRRQuery.component";
import { FormsModule } from "@angular/forms";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { CustomerFindFormModule } from "../../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { PartNumberFindFormModule } from "../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { AssetNumberFindFormModule } from "../../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetFamilyFindFormModule } from "../../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRQueryState
            ]
        }),
        FormsModule,
        TipDateFieldModule,
        CustomerFindFormModule,
        AssetNumberFindFormModule,
        AssetFamilyFindFormModule,
        PartNumberFindFormModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        TipAttributeDirectivesModule
    ],
    declarations: [ GageRRQuery ]
})

export class GageRRQueryModule {};