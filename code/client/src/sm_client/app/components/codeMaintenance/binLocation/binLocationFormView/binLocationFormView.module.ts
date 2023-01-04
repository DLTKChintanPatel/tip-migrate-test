import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { BinLocationFormViewState } from './binLocationFormView.state';
import { BinLocationFormView } from './binLocationFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        BinLocationFormViewState
      ]
    }),
  ],
  declarations: [BinLocationFormView]
})
class BinLocationFormViewModule { }

export { BinLocationFormViewModule };