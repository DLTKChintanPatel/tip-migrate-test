import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { locationToWorkCenterRelationResultState } from "./locationToWorkCenterRelationResult.state";
import { LocationToWorkCenterRelationResultComponent } from "./locationToWorkCenterRelationResult.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module"; 
import { DxTextBoxModule } from "devextreme-angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxTextBoxModule,
    WorkCenterFindFormModule,
    UIRouterModule.forChild({
      states: [locationToWorkCenterRelationResultState]
    }),
  ],
  declarations: [LocationToWorkCenterRelationResultComponent],
})
export class LocationToWorkCenterRelationResultModule {}