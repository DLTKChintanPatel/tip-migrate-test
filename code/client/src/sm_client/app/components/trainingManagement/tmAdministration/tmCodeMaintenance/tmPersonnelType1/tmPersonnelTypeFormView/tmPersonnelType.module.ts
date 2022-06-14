import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TmPersonnelTypeFormViewState } from './tmPersonnelTypeFormView.state';
import { TmPersonnelTypeFormView } from './tmPersonnelTypeFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        TmPersonnelTypeFormViewState
      ]
    }),
  ],
  declarations: [TmPersonnelTypeFormView]
})
class TmPersonnelTypeFormViewModule { }

export { TmPersonnelTypeFormViewModule };