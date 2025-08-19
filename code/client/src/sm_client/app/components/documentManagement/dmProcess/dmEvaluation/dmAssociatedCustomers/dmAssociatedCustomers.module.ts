import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { DmAssociatedCustomers } from './dmAssociatedCustomers.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { dmAssociatedCustomersState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [DmAssociatedCustomers],
  
})
class DmAssociatedCustomersModule { }

export { DmAssociatedCustomersModule };
