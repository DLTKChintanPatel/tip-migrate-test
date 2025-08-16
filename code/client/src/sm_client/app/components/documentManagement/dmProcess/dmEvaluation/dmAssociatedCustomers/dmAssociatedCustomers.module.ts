import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { DmAssociatedCustomers } from './dmAssociatedCustomers.component';
import { dmAssociatedCustomersState } from './dmAssociatedCustomers.state';
import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { CustomerFindFormModule } from "../../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { DxTextBoxModule } from "devextreme-angular/ui/text-box";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    CustomerFindFormModule,
    DxTextBoxModule,
    UIRouterModule.forChild({
      states: [
        dmAssociatedCustomersState
      ]
    }),
  ],
  declarations: [DmAssociatedCustomers],
  
})
class DmAssociatedCustomersModule { }

export { DmAssociatedCustomersModule };
