import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { RskTypeRelPotentialAreasOfImpact } from './rskTypeRelPotentialAreasOfImpact.component';
import { rskTypeRelPotentialAreasOfImpactState } from './rskTypeRelPotentialAreasOfImpact.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { PotentialAreasOfImpactFindFormModule } from "src/sm_client/app/components/common/findFormAngular/potentialAreasOfImpactFindForm/potentialAreasOfImpactFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    PotentialAreasOfImpactFindFormModule,
    UIRouterModule.forChild({
      states: [ rskTypeRelPotentialAreasOfImpactState ]
    }),
  ],
  declarations: [ RskTypeRelPotentialAreasOfImpact ],
  entryComponents: []
})
class RskTypeRelPotentialAreasOfImpactModule {}

export { RskTypeRelPotentialAreasOfImpactModule };
