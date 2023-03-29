import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { FmeTypeRelCaTypeComponent } from './fmeTypeRelCaType.component';
import { fmeTypeRelCaTypeState } from './fmeTypeRelCaType.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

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
  entryComponents: []
})
class FmeTypeRelCaTypeModule { }

export { FmeTypeRelCaTypeModule };
