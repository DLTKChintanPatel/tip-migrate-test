import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { BidCalculatorComponent } from "./bidCalculator.component";
import { bidCalculatorState } from "./bidCalculator.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        PartNumberFindFormModule,
        SupplierFindFormModule,
        UIRouterModule.forChild({
            states: [bidCalculatorState]
        }),
    ],
    declarations: [BidCalculatorComponent]
})
class BidCalculatorModule { }
export { BidCalculatorModule };