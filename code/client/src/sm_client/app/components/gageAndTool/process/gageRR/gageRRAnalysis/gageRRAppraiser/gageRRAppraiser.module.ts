import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { gageRRAppraiserState } from ...;
import { GageRRAppraiser } from "./gageRRAppraiser.component";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LoginIdFindFormModule,
        PartNumberFindFormModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
    declarations: [ GageRRAppraiser ]
})

export class GageRRAppraiserModule {};