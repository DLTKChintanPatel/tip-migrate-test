import { NgModule  } from "@angular/core";
import { TransactionInAndOutWarningComponent } from "./transactionInAndOutWarning.component";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GridModule
    ],
    declarations: [TransactionInAndOutWarningComponent],
    exports: [TransactionInAndOutWarningComponent],})
export class TransactionInAndOutWarningModule {};