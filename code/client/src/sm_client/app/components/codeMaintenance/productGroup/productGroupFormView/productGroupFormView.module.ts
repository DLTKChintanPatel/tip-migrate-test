import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ProductGroupFormViewState } from './productGroupFormView.state';
import { ProductGroupFormView } from './productGroupFormView.component';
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
        ProductGroupFormViewState
      ]
    }),
  ],
  declarations: [ProductGroupFormView]
})
class ProductGroupFormViewModule { }

export { ProductGroupFormViewModule };