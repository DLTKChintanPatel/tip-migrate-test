import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRAppraiserState } from "./gageRRAppraiser.state";
import { GageRRAppraiser } from "./gageRRAppraiser.component";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRAppraiserState
            ]
        }),
        LoginIdFindFormModule,
        PartNumberFindFormModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
    declarations: [ GageRRAppraiser ]
})

export class GageRRAppraiserModule {};