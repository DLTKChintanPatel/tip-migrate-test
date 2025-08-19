import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";

import { FmeTypeRelCaTypeComponent } from './fmeTypeRelCaType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeTypeRelCaTypeState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [FmeTypeRelCaTypeComponent],
  
})
class FmeTypeRelCaTypeModule { }

export { FmeTypeRelCaTypeModule };
