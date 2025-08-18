// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {NgModule} from "@angular/core";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";
import {OperationToCommonCrit} from "./operationToCommonCrit.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {OperationToCommonCritState} from "./operationToCommonCrit.state";
import {CommonCriteriaFindFormModule} from "../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {DxTextBoxModule} from "devextreme-angular";
import {WarehouseFindFormModule} from "../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import {TipAttributeDirectivesModule} from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CommonCriteriaFindFormModule,
        WarehouseFindFormModule,
        DxTextBoxModule,
        GridModule

    ],
    declarations: [OperationToCommonCrit]
})
class OperationToCommonCritModule { }

export { OperationToCommonCritModule };
