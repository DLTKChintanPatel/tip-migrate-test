import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { CaReportsToAmRelation } from "./caReportsToAmRelation.component";
import { caReportsToAmRelationState } from "./caReportsToAmRelation.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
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
  entryComponents: []
})
class CaReportsToAmRelationModule { }

export { CaReportsToAmRelationModule };
