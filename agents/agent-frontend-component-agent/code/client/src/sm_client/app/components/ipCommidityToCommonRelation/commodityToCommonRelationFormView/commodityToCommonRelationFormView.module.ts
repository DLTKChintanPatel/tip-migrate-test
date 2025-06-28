import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { WarehouseFindFormModule } from '../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module';
import { OperationFindFormModule } from '../../common/findFormAngular/operationFindForm/operationFindForm.module';
import { CommonCriteriaFindFormModule } from '../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { commodityToCommonCrireriaState } from './commodityToCommonRelationFormView.state';
import { CommodityToCommonCriteria } from './commodityToCommonRelationFormView.component';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';
import { DxNumberBoxModule, DxTextBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxTextBoxModule,
    DxNumberBoxModule,
    TipAttributeDirectivesModule,
    WarehouseFindFormModule,
    OperationFindFormModule,
    CommonCriteriaFindFormModule,
    UIRouterModule.forChild({
      states: [
        commodityToCommonCrireriaState
      ]
    }),
  ],
  declarations: [CommodityToCommonCriteria]
})
class CommodityToCommonCriteriaModule { }

export { CommodityToCommonCriteriaModule };
