import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommodityFindFormModule } from "../../../../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { PartNumberFindFormModule } from "../../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { CalculateSrComponent } from "./calculateSr.component";
import { calculateSrState } from "./calculateSr.state";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        PartNumberFindFormModule,
        CommodityFindFormModule,
        SupplierFindFormModule,
        UIRouterModule.forChild({
            states: [
                calculateSrState
            ]
        }),
    ],
    declarations: [ CalculateSrComponent ]
})

export class CalculateSrModule {};