import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { FindingCodeQueryModule } from './findingCodeQuery/findingCodeQuery.module';
import { FindingCodeListModule } from './findingCodeList/findingCodeList.module';
import { FindingCodeFormViewModule } from './findingCodeFormView/findingCodeFormView.module';
import { FindingCode }  from './findingCode.component';
import { findingCodeState } from './findingCode.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        findingCodeState
      ]
    }),
    FindingCodeQueryModule,
    FindingCodeListModule,
    FindingCodeFormViewModule
  ],
  declarations: [ FindingCode ],
  entryComponents: []
})
class FindingCodeModule { }

export { FindingCodeModule };
