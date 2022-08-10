import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { NcNcToChRelation }  from './ncNcToChRelation.component';
import { ncNcToChRelationState } from './ncNcToChRelation.state';
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { FormsModule } from "@angular/forms";
@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        ncNcToChRelationState
      ]
    }),
    LocationFindFormModule
  ],
  declarations: [ NcNcToChRelation ],
  entryComponents: []
})
class NcNcToChRelationModule { }

export { NcNcToChRelationModule };
