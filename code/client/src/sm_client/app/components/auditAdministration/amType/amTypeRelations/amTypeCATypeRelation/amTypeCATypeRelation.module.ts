import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { AmTypeCATypeRelationComponent } from './amTypeCATypeRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { amTypeCATypeRelationState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [AmTypeCATypeRelationComponent],
  
})
class AmTypeCATypeRelationModule { }

export { AmTypeCATypeRelationModule };
