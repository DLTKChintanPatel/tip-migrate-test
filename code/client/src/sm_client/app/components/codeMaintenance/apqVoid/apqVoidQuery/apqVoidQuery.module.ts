import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { apqVoidQueryState } from './apqVoidQuery.state';
import { ApqVoidQuery } from './apqVoidQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common'; 
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    TipQaUiModule,
    UIRouterModule.forChild({
      states: [
        apqVoidQueryState
      ]
    }),
  ],
  declarations: [ApqVoidQuery]
})
class ApqVoidQueryModule { }

export { ApqVoidQueryModule };
