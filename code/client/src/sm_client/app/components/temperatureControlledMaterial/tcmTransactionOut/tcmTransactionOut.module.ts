import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tcmTransactionOutState } from "./tcmTransactionOut.state";
import { TcmTransactionOutComponent } from "./tcmTransactionOut.component";
import { FormsModule } from "@angular/forms";
import { InventoryItemNumberFindFormModule } from "../../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import materialExpirationWarningMessagesModule from "../../common/materialExpirationWarningMessages/materialExpirationWarningMessages";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports:[
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcmTransactionOutState
            ]
        }),
        WorkOrderFindFormModule,
        InventoryItemNumberFindFormModule,
        GridModule
        // materialExpirationWarningMessagesModule
    ],
    declarations: [TcmTransactionOutComponent],
    entryComponents: []
})
class TcmTransactionOutModule{};
export {TcmTransactionOutModule};