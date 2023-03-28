import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { faiQueryState } from "./faiQuery.state";
import { FaiQueryComponent } from "./faiQuery.component";
import { FormsModule } from "@angular/forms";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { OperationFindFormModule } from "../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipQaUiModule,
        PartNumberFindFormModule,
        FactoryFindFormModule,
        LoginIdFindFormModule,
        WorkOrderFindFormModule,
        OperationFindFormModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
            states: [faiQueryState]
        })
    ], 
    declarations: [FaiQueryComponent]
})
class FaiQueryModule {}; 
export { FaiQueryModule };