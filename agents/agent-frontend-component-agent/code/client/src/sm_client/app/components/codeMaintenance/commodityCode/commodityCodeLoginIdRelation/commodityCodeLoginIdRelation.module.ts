import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommodityCodeLoginIdRelation } from './commodityCodeLoginIdRelation.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { CommonModule } from '@angular/common';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { commodityCodeLoginIdRelationState } from './commodityCodeLoginIdRelation.state';
import { GenericCodeMaintenanceFormViewModule } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { DxTextBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    FormsModule,
    GridModule,
    CommonModule,
    DxTextBoxModule,
    LoginIdFindFormModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        commodityCodeLoginIdRelationState
      ]
    }),
  ],
  declarations: [CommodityCodeLoginIdRelation]
})
class CommodityCodeLoginIdRelationModule { }

export { CommodityCodeLoginIdRelationModule };
