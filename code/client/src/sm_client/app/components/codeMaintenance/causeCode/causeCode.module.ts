import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { CauseCodeQueryModule } from './causeCodeQuery/causeCodeQuery.module';
import { CauseCodeListModule } from './causeCodeList/causeCodeList.module';
import { CauseCodeFormViewModule } from './causeCodeFormView/causeCodeFormView.module';
import { CauseCode }  from './causeCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { causeCodeState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    CauseCodeQueryModule,
    CauseCodeListModule,
    CauseCodeFormViewModule
  ],
  declarations: [ CauseCode ],
  
})
class CauseCodeModule { }

export { CauseCodeModule };
