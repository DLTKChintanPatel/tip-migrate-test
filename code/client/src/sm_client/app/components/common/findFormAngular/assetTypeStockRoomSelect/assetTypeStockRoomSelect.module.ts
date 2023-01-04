import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { AssetTypeStockRoomSelectComponent } from "./assetTypeStockRoomSelect.component";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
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