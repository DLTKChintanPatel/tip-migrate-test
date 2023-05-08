import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { InventoryItemNumberFindFormComponent } from "./inventoryItemNumberFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { PoNumberFindFormModule } from "../poNumberFindForm/poNumberFindForm.module";
import { ReceiverFindFormModule } from "../receiverFindForm/receiverFindForm.module";
import { WorkOrderFindFormModule } from "../workOrderFindForm/workOrderFindForm.module";
import { PartNumberFindFormModule } from "../partNumberFindForm/partNumberFindForm.module";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetNumberFindFormModule } from "../assetNumberFindForm/assetNumberFindForm.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        PoNumberFindFormModule,
        ReceiverFindFormModule,
        WorkOrderFindFormModule,
        PartNumberFindFormModule,
        TipAttributeDirectivesModule,
        AssetNumberFindFormModule,
    ],
    declarations: [
        InventoryItemNumberFindFormComponent
    ],
    exports: [
        InventoryItemNumberFindFormComponent
    ]
})
class InventoryItemNumberFindFormModule { }

export { InventoryItemNumberFindFormModule };