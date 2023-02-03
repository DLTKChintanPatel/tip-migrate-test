import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { DmAssociatedCustomers } from './dmAssociatedCustomers.component';
import { dmAssociatedCustomersState } from './dmAssociatedCustomers.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    CustomerFindFormModule,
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
