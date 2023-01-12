import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { processToCommonCriteriaState } from './processToCommonCriteria.state';
import { ProcessToCommonCriteria } from './processToCommonCriteria.component';
import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from '../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { WarehouseFindFormModule } from '../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module';

@NgModule({
  imports: [
    GridModule,
    TipAttributeDirectivesModule,
    CommonCriteriaFindFormModule,
    WarehouseFindFormModule,
    DxTextBoxModule,
    UIRouterModule.forChild({
      states: [
        processToCommonCriteriaState
      ]
    }),
  ],
  declarations: [ProcessToCommonCriteria]
})
class ProcessToCommonCriteriaModule { }

export { ProcessToCommonCriteriaModule };
