import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riCommodityQueryState } from './riCommodityQuery.state';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { CommodityFindFormModule } from "../../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { RiCommodityQuery } from "./riCommodityQuery.component";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceQueryModule,
        GenericCodeMaintenanceQueryButtonRowModule,
        CommodityFindFormModule,
        UIRouterModule.forChild({
            states: [
                riCommodityQueryState
            ]
        }),
    ],
    declarations: [RiCommodityQuery],
})
class RiCommodityQueryModule { }

export { RiCommodityQueryModule };
