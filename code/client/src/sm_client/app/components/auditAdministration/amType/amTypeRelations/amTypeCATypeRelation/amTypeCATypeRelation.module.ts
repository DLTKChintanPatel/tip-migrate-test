import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { AmTypeCATypeRelationComponent } from './amTypeCATypeRelation.component';
import { amTypeCATypeRelationState } from './amTypeCATypeRelation.state';
import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        amTypeCATypeRelationState
      ]
    }),
  ],
  declarations: [AmTypeCATypeRelationComponent],
  
})
class AmTypeCATypeRelationModule { }

export { AmTypeCATypeRelationModule };
