import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { FindingCodeQueryModule } from './findingCodeQuery/findingCodeQuery.module';
import { FindingCodeListModule } from './findingCodeList/findingCodeList.module';
import { FindingCodeFormViewModule } from './findingCodeFormView/findingCodeFormView.module';
import { FindingCode }  from './findingCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { findingCodeState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    FindingCodeQueryModule,
    FindingCodeListModule,
    FindingCodeFormViewModule
  ],
  declarations: [ FindingCode ],
  
})
class FindingCodeModule { }

export { FindingCodeModule };
