import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { CaReportsToNcRelation }  from './caReportsToNcRelation.component';
import { caReportsToNcRelationState } from './caReportsToNcRelation.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    LocationFindFormModule,
    PartNumberFindFormModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        caReportsToNcRelationState
      ]
    })
  ],
  declarations: [ CaReportsToNcRelation ],
  
})
class CaReportsToNcRelationModule { }

export { CaReportsToNcRelationModule };
