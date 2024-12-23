import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { fmeTypeUiConfigFmeClosureState } from './fmeTypeUiConfigFmeClosure.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        fmeTypeUiConfigFmeClosureState
      ]
    }),
  ],
  
})
class FmeTypeUiConfigFmeClosureModule { }

export { FmeTypeUiConfigFmeClosureModule };
