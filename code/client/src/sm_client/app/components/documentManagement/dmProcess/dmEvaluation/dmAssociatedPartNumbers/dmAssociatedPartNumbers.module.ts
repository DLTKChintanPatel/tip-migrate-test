import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";

import { DmAssociatedPartNumbers } from './dmAssociatedPartNumbers.component';
import { dmAssociatedPartNumbersState } from './dmAssociatedPartNumbers.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    PartNumberFindFormModule,
    DxTextBoxModule,
    UIRouterModule.forChild({
      states: [
        dmAssociatedPartNumbersState
      ]
    }),
  ],
  declarations: [DmAssociatedPartNumbers],
  entryComponents: []
})
class DmAssociatedPartNumbersModule { }

export { DmAssociatedPartNumbersModule };
