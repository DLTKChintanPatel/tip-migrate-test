import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { amAuditTypeToCommonCritState } from ...;
import { AmAuditTypeToCommonCrit } from './amAuditTypeToCommonCrit.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import { CommonCriteriaFindFormModule } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    CommonCriteriaFindFormModule,
    DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [AmAuditTypeToCommonCrit]
})
class AmAuditTypeToCommonCritModule { }

export { AmAuditTypeToCommonCritModule };
