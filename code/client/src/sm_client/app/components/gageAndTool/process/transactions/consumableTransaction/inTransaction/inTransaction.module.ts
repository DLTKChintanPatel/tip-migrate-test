import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { InTransactionState } from './inTransaction.state';
import { InTransaction } from './inTransaction.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule } from 'devextreme-angular';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxHtmlEditorModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        InTransactionState
      ]
    }),
  ],
  declarations: [InTransaction]
})
class InTransactionModule { }

export { InTransactionModule };