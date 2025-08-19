import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// import { locationToWorkCenterRelationResultState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [LocationToWorkCenterRelationResultComponent],
})
export class LocationToWorkCenterRelationResultModule {}