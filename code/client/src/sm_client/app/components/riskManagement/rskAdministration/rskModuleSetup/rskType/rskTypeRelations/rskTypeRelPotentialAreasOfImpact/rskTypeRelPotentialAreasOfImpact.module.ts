import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { DevExtremeModule } from "devextreme-angular";
import { RskTypeRelPotentialAreasOfImpact } from './rskTypeRelPotentialAreasOfImpact.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// import { PotentialAreasOfImpactFindFormModule } from './rskTypeRelPotentialAreasOfImpact.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        // PotentialAreasOfImpactFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RskTypeRelPotentialAreasOfImpact
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: []
})
class RskTypeRelPotentialAreasOfImpactModule {}

export { RskTypeRelPotentialAreasOfImpactModule };
