import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular/ui/text-box";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { BidCalculatorComponent } from "./bidCalculator.component";
import { bidCalculatorState } from "./bidCalculator.state";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        DxTextBoxModule,
        GridModule,
        TipAttributeDirectivesModule,
        PartNumberFindFormModule,
        SupplierFindFormModule,
        TipDownloadFileModule,
        UIRouterModule.forChild({
            states: [bidCalculatorState]
        }),
    ],
    declarations: [BidCalculatorComponent]
})
class BidCalculatorModule { }
export { BidCalculatorModule };