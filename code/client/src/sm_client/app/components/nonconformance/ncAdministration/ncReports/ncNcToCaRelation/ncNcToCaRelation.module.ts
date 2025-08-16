import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { NcNcToCaRelation }  from './ncNcToCaRelation.component';
import { ncNcToCaRelationState } from './ncNcToCaRelation.state';
import { LocationFindFormModule } from '../../../../common/findFormAngular/locationFindForm/locationFindForm.module';
import { PartNumberFindFormModule } from '../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { ProcessFindFormModule } from '../../../../common/findFormAngular/processFindForm/processFindForm.module';
import { FormsModule } from "@angular/forms";
import { TipDownloadFileModule } from '../../../../tipBasicComponents/tip-download-file/tip-download-file.module';
@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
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
  
})
class NcNcToCaRelationModule { }

export { NcNcToCaRelationModule };
