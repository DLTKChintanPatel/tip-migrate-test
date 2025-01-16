import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { PartGroupFindFormModule } from "../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { IpSkipLotFormView } from "./ipSkipLotFormView.component";
import { ipSkipLotFormViewState } from "./ipSkipLotFormView.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        PartNumberFindFormModule,
        OperationFindFormModule,
        PartGroupFindFormModule,
        UIRouterModule.forChild({
            states: [
                ipSkipLotFormViewState
            ]
        }),
    ],
    declarations: [IpSkipLotFormView]
})

class IpSkipLotFormViewModule { }

export { IpSkipLotFormViewModule };