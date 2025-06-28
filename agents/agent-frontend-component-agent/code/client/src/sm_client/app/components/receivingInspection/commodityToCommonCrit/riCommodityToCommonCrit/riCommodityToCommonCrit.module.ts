import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riCommodityToCommonCritState } from './riCommodityToCommonCrit.state';
import { RiCommodityToCommonCrit } from './riCommodityToCommonCrit.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonCriteriaFindFormModule } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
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
    UIRouterModule.forChild({
      states: [
        riCommodityToCommonCritState
      ]
    }),
  ],
  declarations: [RiCommodityToCommonCrit]
})
class RiCommodityToCommonCritModule { }

export { RiCommodityToCommonCritModule };
