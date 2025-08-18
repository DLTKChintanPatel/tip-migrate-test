import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { locationCodeBinLocationState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [LocationCodeBinLocation]
})
class LocationCodeBinLocationModule { }

export { LocationCodeBinLocationModule };
