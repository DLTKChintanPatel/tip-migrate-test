import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";

import { DmAssociatedPartNumbers } from './dmAssociatedPartNumbers.component';
import { dmAssociatedPartNumbersState } from './dmAssociatedPartNumbers.state';
import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { PartNumberFindFormModule } from "../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";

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
  
})
class DmAssociatedPartNumbersModule { }

export { DmAssociatedPartNumbersModule };
