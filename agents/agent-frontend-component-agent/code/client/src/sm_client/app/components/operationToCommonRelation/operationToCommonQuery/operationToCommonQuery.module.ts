import {UIRouterModule} from "@uirouter/angular";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {NgModule} from "@angular/core";
import {operationToCommonQueryState} from "./operationToCommonQuery.state";
import {OperationToCommonQuery} from "./operationToCommonQuery.component";
import {DxCheckBoxModule} from "devextreme-angular";
import {OperationFindFormModule} from "../../common/findFormAngular/operationFindForm/operationFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        UIRouterModule.forChild({
            states: [
                operationToCommonQueryState
            ]
        }),
        DxCheckBoxModule,
        OperationFindFormModule,

    ],
    declarations: [OperationToCommonQuery]
})
class OperationToCommonQueryModule { }

export { OperationToCommonQueryModule };
