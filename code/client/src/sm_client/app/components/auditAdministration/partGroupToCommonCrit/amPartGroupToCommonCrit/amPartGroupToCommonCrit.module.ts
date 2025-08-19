import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { PartGroupToCommonCritFormView } from './amPartGroupToCommonCrit.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { partGroupToCommonCritFormViewState } from ...;
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';


@NgModule({
  imports: [
    GridModule,
    DxTextBoxModule,
    CommonModule,
    CommonCriteriaFindFormModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [PartGroupToCommonCritFormView]
})
class PartGroupToCommonCritFormViewModule { }

export { PartGroupToCommonCritFormViewModule };
