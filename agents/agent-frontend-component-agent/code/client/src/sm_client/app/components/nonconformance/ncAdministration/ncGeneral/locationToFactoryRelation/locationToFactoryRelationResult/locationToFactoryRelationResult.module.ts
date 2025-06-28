import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { locationToFactoryRelationResultState } from "./locationToFactoryRelationResult.state";
import { LocationToFactoryRelationResultComponent } from "./locationToFactoryRelationResult.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { DxTextBoxModule } from "devextreme-angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxTextBoxModule,
    FactoryFindFormModule,
    UIRouterModule.forChild({
      states: [locationToFactoryRelationResultState]
    }),
  ],
  declarations: [LocationToFactoryRelationResultComponent],
})
export class LocationToFactoryRelationResultModule {}