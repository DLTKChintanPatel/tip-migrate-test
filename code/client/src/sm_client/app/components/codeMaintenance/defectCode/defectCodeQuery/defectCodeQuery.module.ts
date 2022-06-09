import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { defectCodeQueryState } from './defectCodeQuery.state';
import { DefectCodeQuery } from './defectCodeQuery.component';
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
        defectCodeQueryState
      ]
    }),
  ],
  declarations: [DefectCodeQuery],
  providers: [dataServiceProvider]
})
class DefectCodeQueryModule { }

export { DefectCodeQueryModule };
