import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxTextBoxModule } from "devextreme-angular";

import { DmAssociatedPartNumbers } from './dmAssociatedPartNumbers.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { dmAssociatedPartNumbersState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    PartNumberFindFormModule,
    DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [DmAssociatedPartNumbers],
  
})
class DmAssociatedPartNumbersModule { }

export { DmAssociatedPartNumbersModule };
