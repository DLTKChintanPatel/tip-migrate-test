import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular/ui/check-box";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { PartGroupFindFormModule } from "../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { IpSkipLotQuery } from "./ipSkipLotQuery.component";
import { ipSkipLotQueryState } from "./ipSkipLotQuery.state";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        DxCheckBoxModule,
        PartNumberFindFormModule,
        OperationFindFormModule,
        PartGroupFindFormModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                ipSkipLotQueryState
            ]
        }),
    ],
    declarations: [IpSkipLotQuery]
})

class IpSkipLotQueryModule { }

export { IpSkipLotQueryModule };