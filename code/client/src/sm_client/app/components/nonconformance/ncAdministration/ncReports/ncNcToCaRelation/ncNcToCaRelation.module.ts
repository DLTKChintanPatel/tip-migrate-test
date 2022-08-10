import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { NcNcToCaRelation }  from './ncNcToCaRelation.component';
import { ncNcToCaRelationState } from './ncNcToCaRelation.state';
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { FormsModule } from "@angular/forms";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ncNcToCaRelationState
      ]
    }),
    LocationFindFormModule,
    PartNumberFindFormModule,
    ProcessFindFormModule,
  ],
  declarations: [ NcNcToCaRelation ],
  entryComponents: []
})
class NcNcToCaRelationModule { }

export { NcNcToCaRelationModule };
