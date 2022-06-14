import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmPersonnelClassFormViewState } from './tmPersonnelClassFormView.state';
import {TmPersonnelClassFormView } from './tmPersonnelClassFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        tmPersonnelClassFormViewState
      ]
    }),
  ],
  declarations: [TmPersonnelClassFormView]
})
class TmPersonnelClassFormViewModule { }

export { TmPersonnelClassFormViewModule };