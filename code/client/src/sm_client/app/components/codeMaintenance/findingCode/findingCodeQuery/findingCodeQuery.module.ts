import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
 import { findingCodeQueryState } from './findingCodeQuery.state';
 import { FindingCodeQuery } from './findingCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common'; 

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [FindingCodeQuery]
})
class FindingCodeQueryModule { }

export { FindingCodeQueryModule };
