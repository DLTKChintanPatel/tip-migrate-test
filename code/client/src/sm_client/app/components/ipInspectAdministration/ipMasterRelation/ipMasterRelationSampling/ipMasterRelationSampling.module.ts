import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ipMasterRelationSamplingState } from './ipMasterRelationSampling.state';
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
    UIRouterModule.forChild({
      states: [
        ipMasterRelationSamplingState
      ]
    }),
  ],
  declarations: [IpMasterRelationSampling]
})
class IpMasterRelationSamplingModule { }

export { IpMasterRelationSamplingModule };
