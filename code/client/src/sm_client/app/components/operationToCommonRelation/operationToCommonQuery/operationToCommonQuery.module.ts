// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {NgModule} from "@angular/core";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {operationToCommonQueryState} from "./operationToCommonQuery.state";
import {OperationToCommonQuery} from "./operationToCommonQuery.component";
import {DxCheckBoxModule} from "devextreme-angular";
import {OperationFindFormModule} from "../../common/findFormAngular/operationFindForm/operationFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxCheckBoxModule,
        OperationFindFormModule,

    ],
    declarations: [OperationToCommonQuery]
})
class OperationToCommonQueryModule { }

export { OperationToCommonQueryModule };
