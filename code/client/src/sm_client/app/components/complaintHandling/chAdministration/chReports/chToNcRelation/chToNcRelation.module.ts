import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { ChToNcRelation } from "./chToNcRelation.component";
import { chToNcRelationState } from "./chToNcRelation.state";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    LocationFindFormModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chToNcRelationState,
      ]
    }),
  
  ],
  declarations: [ ChToNcRelation],
  entryComponents: []
})
class ChToNcRelationModule { }

export { ChToNcRelationModule };