import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { DxCheckBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { RiMasterRelationSampling } from "./riMasterRelationSampling.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { riMasterRelationSamplingState } from ...;
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceFormViewModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [RiMasterRelationSampling]
})
class RiMasterRelationSamplingModule { }

export { RiMasterRelationSamplingModule };
