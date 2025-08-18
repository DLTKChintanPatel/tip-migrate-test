import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { NcNcToCaRelation }  from './ncNcToCaRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncNcToCaRelationState } from ...;
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { FormsModule } from "@angular/forms";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LocationFindFormModule,
    PartNumberFindFormModule,
    ProcessFindFormModule,
  ],
  declarations: [ NcNcToCaRelation ],
  
})
class NcNcToCaRelationModule { }

export { NcNcToCaRelationModule };
