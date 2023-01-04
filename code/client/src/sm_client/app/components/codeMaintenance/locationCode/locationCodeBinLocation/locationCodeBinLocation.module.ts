import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { locationCodeBinLocationState } from './locationCodeBinLocation.state';
import { LocationCodeBinLocation } from './locationCodeBinLocation.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';
import { BinLocationFindFormModule } from '../../../common/findFormAngular/binLocationFindForm/binLocationFindForm.module';
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    FormsModule,
    GridModule,
    CommonModule,
    DxTextBoxModule,
    BinLocationFindFormModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        locationCodeBinLocationState
      ]
    }),
  ],
  declarations: [LocationCodeBinLocation]
})
class LocationCodeBinLocationModule { }

export { LocationCodeBinLocationModule };
