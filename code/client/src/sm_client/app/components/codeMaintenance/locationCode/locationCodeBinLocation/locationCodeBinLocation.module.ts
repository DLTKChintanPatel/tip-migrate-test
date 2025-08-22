import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { LocationCodeBinLocation } from './locationCodeBinLocation.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';
import { BinLocationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/binLocationFindForm/binLocationFindForm.module';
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
        RouterModule,
        LocationCodeBinLocation
    ],
})
class LocationCodeBinLocationModule { }

export { LocationCodeBinLocationModule };
