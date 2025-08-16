import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LocationFindFormModule } from "../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { TipDownloadFileModule } from "../../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { CaReportsToAmRelation } from "./caReportsToAmRelation.component";
import { caReportsToAmRelationState } from "./caReportsToAmRelation.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    LocationFindFormModule,
    PartNumberFindFormModule,
    UIRouterModule.forChild({
      states: [
        caReportsToAmRelationState
      ]
    })
  ],
  declarations: [ CaReportsToAmRelation ],
  
})
class CaReportsToAmRelationModule { }

export { CaReportsToAmRelationModule };
