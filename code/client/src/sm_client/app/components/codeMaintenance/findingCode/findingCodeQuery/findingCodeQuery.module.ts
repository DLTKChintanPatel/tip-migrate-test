import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
 import { findingCodeQueryState } from './findingCodeQuery.state';
 import { FindingCodeQuery } from './findingCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common'; 

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        findingCodeQueryState
      ]
    }),
  ],
  declarations: [FindingCodeQuery]
})
class FindingCodeQueryModule { }

export { FindingCodeQueryModule };
