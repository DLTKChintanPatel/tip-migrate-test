import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CauseCodeQueryModule } from './causeCodeQuery/causeCodeQuery.module';
import { CauseCodeListModule } from './causeCodeList/causeCodeList.module';
import { CauseCodeFormViewModule } from './causeCodeFormView/causeCodeFormView.module';
import { CauseCode }  from './causeCode.component';
import { causeCodeState } from './causeCode.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        causeCodeState
      ]
    }),
    CauseCodeQueryModule,
    CauseCodeListModule,
    CauseCodeFormViewModule
  ],
  declarations: [ CauseCode ],
  entryComponents: []
})
class CauseCodeModule { }

export { CauseCodeModule };
