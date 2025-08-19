import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { ipMasterRelationSamplingState } from ...;
import { IpMasterRelationSampling } from './ipMasterRelationSampling.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GridModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [IpMasterRelationSampling]
})
class IpMasterRelationSamplingModule { }

export { IpMasterRelationSamplingModule };
