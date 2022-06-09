import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { EndUsePartModelFormViewState } from './endUsePartModelFormView.state';
import { EndUsePartModelFormView } from './endUsePartModelFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        EndUsePartModelFormViewState
      ]
    }),
  ],
  declarations: [EndUsePartModelFormView]
})
class EndUsePartModelFormViewModule { }

export { EndUsePartModelFormViewModule };