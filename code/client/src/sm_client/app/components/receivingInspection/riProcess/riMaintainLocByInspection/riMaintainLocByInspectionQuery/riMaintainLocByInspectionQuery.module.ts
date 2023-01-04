import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riMaintainLocByInspectionQueryState } from './riMaintainLocByInspectionQuery.state';
import { RiMaintainLocByInspectionQuery } from './riMaintainLocByInspectionQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import {SupplierFindFormModule} from "../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import {WarehouseFindFormModule} from "../../../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import {FactoryFindFormModule} from "../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import {PoNumberFindFormModule} from "../../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import {PartNumberFindFormModule} from "../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {LocationFindFormModule} from "../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import {ReceiverFindFormModule} from "../../../../common/findFormAngular/receiverFindForm/receiverFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        UIRouterModule.forChild({
            states: [
                riMaintainLocByInspectionQueryState
            ]
        }),
        SupplierFindFormModule,
        WarehouseFindFormModule,
        FactoryFindFormModule,
        PoNumberFindFormModule,
        PartNumberFindFormModule,
        LocationFindFormModule,
        ReceiverFindFormModule,
    ],
  declarations: [RiMaintainLocByInspectionQuery]
})
class RiMaintainLocByInspectionQueryModule { }

export { RiMaintainLocByInspectionQueryModule };
