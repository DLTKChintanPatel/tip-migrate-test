import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { AmLoginIdRelationModule } from "./amLoginIdRelation/amLoginIdRelation.module";
import { ApprGrpRelationOverviewModule } from "./apprGrpRelationOverview/apprGrpRelationOverview.module";
import { ApprovalGroupFormViewComponent } from "./approvalGroupFormView.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ApqLoginIdRelationModule } from "./apqLoginIdRelation/apqLoginIdRelation.module";
import { CaLoginIdRelationModule } from "./caLoginIdRelation/caLoginIdRelation.module";
import { ChLoginIdRelationModule } from "./chLoginIdRelation/chLoginIdRelation.module";
import { CmLoginIdRelationModule } from "./cmLoginIdRelation/cmLoginIdRelation.module";
import { DmLoginIdRelationModule } from "./dmLoginIdRelation/dmLoginIdRelation.module";
import { FmeLoginIdRelationModule } from "./fmeLoginIdRelation/fmeLoginIdRelation.module";
import { NcLoginIdRelationModule } from "./ncLoginIdRelation/ncLoginIdRelation.module";
import { RskLoginIdRelationModule } from "./rskLoginIdRelation/rskLoginIdRelation.module";
import { SfeLoginIdRelationModule } from "./sfeLoginIdRelation/sfeLoginIdRelation.module";
import { TmLoginIdRelationModule } from './tmLoginIdRelation/tmLoginIdRelation.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        AmLoginIdRelationModule,
        ApprGrpRelationOverviewModule,
        ApqLoginIdRelationModule,
        CaLoginIdRelationModule,
        ChLoginIdRelationModule,
        DmLoginIdRelationModule,
        NcLoginIdRelationModule,
        FmeLoginIdRelationModule,
        SfeLoginIdRelationModule,
        RskLoginIdRelationModule,
        CmLoginIdRelationModule,
        TmLoginIdRelationModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
    declarations: [ ApprovalGroupFormViewComponent ],
    
})
class ApprovalGroupFormViewModule {};

export { ApprovalGroupFormViewModule };