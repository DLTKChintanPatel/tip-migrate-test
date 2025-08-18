import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { RskTypeRelPotentialAreasOfImpact } from './rskTypeRelPotentialAreasOfImpact.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { rskTypeRelPotentialAreasOfImpactState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { PotentialAreasOfImpactFindFormModule } from "src/sm_client/app/components/common/findFormAngular/potentialAreasOfImpactFindForm/potentialAreasOfImpactFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    PotentialAreasOfImpactFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ RskTypeRelPotentialAreasOfImpact ],
  
})
class RskTypeRelPotentialAreasOfImpactModule {}

export { RskTypeRelPotentialAreasOfImpactModule };
