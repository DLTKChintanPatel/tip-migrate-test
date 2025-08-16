import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { AssetTypeStockRoomSelectComponent } from "./assetTypeStockRoomSelect.component";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        FindFormGridModule
    ],
    declarations: [
        AssetTypeStockRoomSelectComponent
    ],
    exports: [
        AssetTypeStockRoomSelectComponent
    ]
})
class AssetTypeStockRoomSelectModule { }

export { AssetTypeStockRoomSelectModule };