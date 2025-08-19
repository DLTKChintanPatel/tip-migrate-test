import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { riClauseToCommonCritState } from ...;
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { RiClauseToCommonCriteria } from './riClauseToCommonCrit.component';
import { WarehouseFindFormModule } from '../../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GridModule,
    DxTextBoxModule,
    CommonCriteriaFindFormModule,
    WarehouseFindFormModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [RiClauseToCommonCriteria]
})
class RiClauseToCommonCritModule { }

export { RiClauseToCommonCritModule };
