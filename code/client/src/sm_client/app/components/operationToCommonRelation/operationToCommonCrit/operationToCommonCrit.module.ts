import {UIRouterModule} from "@uirouter/angular";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {NgModule} from "@angular/core";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";
import {OperationToCommonCrit} from "./operationToCommonCrit.component";
import {OperationToCommonCritState} from "./operationToCommonCrit.state";
import {CommonCriteriaFindFormModule} from "../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {DxTextBoxModule} from "devextreme-angular";
import {WarehouseFindFormModule} from "../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import {TipAttributeDirectivesModule} from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                OperationToCommonCritState
            ]
        }),
        CommonCriteriaFindFormModule,
        WarehouseFindFormModule,
        DxTextBoxModule,
        GridModule

    ],
    declarations: [OperationToCommonCrit]
})
class OperationToCommonCritModule { }

export { OperationToCommonCritModule };
