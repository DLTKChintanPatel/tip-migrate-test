import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { DmAssociatedCustomers } from './dmAssociatedCustomers.component';
import { dmAssociatedCustomersState } from './dmAssociatedCustomers.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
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
  entryComponents: []
})
class DmAssociatedCustomersModule { }

export { DmAssociatedCustomersModule };
