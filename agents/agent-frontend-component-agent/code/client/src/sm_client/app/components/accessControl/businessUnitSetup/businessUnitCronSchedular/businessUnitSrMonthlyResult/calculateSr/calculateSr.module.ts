import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommodityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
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