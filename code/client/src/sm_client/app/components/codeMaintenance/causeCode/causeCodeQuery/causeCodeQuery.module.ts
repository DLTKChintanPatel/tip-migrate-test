import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { causeCodeQueryState } from './causeCodeQuery.state';
import { CauseCodeQuery } from './causeCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import {dataServiceProvider} from '../../../../common/ajs-upgraded-providers';
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        causeCodeQueryState
      ]
    }),
  ],
  declarations: [CauseCodeQuery],
  providers: [dataServiceProvider]
})
class CauseCodeQueryModule { }

export { CauseCodeQueryModule };
