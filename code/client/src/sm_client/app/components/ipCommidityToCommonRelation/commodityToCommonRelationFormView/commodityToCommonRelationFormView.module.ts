import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { WarehouseFindFormModule } from '../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module';
import { OperationFindFormModule } from '../../common/findFormAngular/operationFindForm/operationFindForm.module';
import { CommonCriteriaFindFormModule } from '../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CommodityToCommonCriteria
    ],
})
class CommodityToCommonCriteriaModule { }

export { CommodityToCommonCriteriaModule };
