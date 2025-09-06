import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../../../../../services/module-access.guard';
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../../../../app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { FactoryFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        DxTextBoxModule,
        CommonModule,
        FormsModule,
        GridModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        FactoryFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
    ],
})
export class DefecttofactoryrelationfactorycodeModule {}