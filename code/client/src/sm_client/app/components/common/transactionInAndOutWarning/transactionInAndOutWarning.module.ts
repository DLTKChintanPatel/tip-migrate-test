import { NgModule } from "@angular/core";
import { TransactionInAndOutWarningComponent } from "./transactionInAndOutWarning.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        GridModule
    ],
    declarations: [TransactionInAndOutWarningComponent],
    exports: [TransactionInAndOutWarningComponent]
})
export class TransactionInAndOutWarningModule{ };