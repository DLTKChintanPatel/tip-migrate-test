import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LocationFindFormModule } from "../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { TipDownloadFileModule } from "../../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { CaReportsToChRelation }  from './caReportsToChRelation.component';
import { caReportsToChRelationState } from './caReportsToChRelation.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
        TipDownloadFileModule,
    TipAttributeDirectivesModule,
    LocationFindFormModule,
    UIRouterModule.forChild({
      states: [
        caReportsToChRelationState
      ]
    })
  ],
  declarations: [ CaReportsToChRelation ],
  
})
class CaReportsToChRelationModule { }

export { CaReportsToChRelationModule };
