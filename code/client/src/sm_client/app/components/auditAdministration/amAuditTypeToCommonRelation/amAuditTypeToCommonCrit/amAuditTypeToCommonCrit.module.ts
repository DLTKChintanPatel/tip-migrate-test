import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amAuditTypeToCommonCritState } from './amAuditTypeToCommonCrit.state';
import { AmAuditTypeToCommonCrit } from './amAuditTypeToCommonCrit.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';
import { CommonCriteriaFindFormModule } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    CommonCriteriaFindFormModule,
    DxTextBoxModule,
    UIRouterModule.forChild({
      states: [
        amAuditTypeToCommonCritState
      ]
    }),
  ],
  declarations: [AmAuditTypeToCommonCrit]
})
class AmAuditTypeToCommonCritModule { }

export { AmAuditTypeToCommonCritModule };
