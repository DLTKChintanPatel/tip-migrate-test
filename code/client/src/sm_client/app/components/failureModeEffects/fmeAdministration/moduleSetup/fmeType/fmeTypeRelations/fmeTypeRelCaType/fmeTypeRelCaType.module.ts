import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { FmeTypeRelCaTypeComponent } from './fmeTypeRelCaType.component';
import { fmeTypeRelCaTypeState } from './fmeTypeRelCaType.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        fmeTypeRelCaTypeState
      ]
    }),
  ],
  declarations: [FmeTypeRelCaTypeComponent],
  
})
class FmeTypeRelCaTypeModule { }

export { FmeTypeRelCaTypeModule };
