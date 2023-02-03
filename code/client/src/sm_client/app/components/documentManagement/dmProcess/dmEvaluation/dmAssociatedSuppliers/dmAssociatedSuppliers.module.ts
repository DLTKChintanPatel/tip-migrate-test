import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { DmAssociatedSuppliers } from './dmAssociatedSuppliers.component';
import { dmAssociatedSuppliersState } from './dmAssociatedSuppliers.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { DxTextBoxModule } from "devextreme-angular/ui/text-box";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    SupplierFindFormModule,
    DxTextBoxModule,
    UIRouterModule.forChild({
      states: [
        dmAssociatedSuppliersState
      ]
    }),
  ],
  declarations: [DmAssociatedSuppliers],
  entryComponents: []
})
class DmAssociatedSuppliersModule { }

export { DmAssociatedSuppliersModule };
