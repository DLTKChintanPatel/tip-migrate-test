import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../findForm/findForm.module";
import { FindFormButtonRowModule } from "../findForm/findFormButtonRow/findFormButtonRow.module";
import { AssetNumberFindFormComponent } from "./assetNumberFindForm.component";
import { FindFormGridModule } from "../findForm/findFormGrid/findFormGrid.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { AssetCategoryFindFormModule } from '../assetCategoryFindForm/assetCategoryFindForm.module';
import { SupplierFindFormModule } from '../supplierFindForm/supplierFindForm.module';
import { CustomerFindFormModule } from '../customerFindForm/customerFindForm.module';
import { PartNumberFindFormModule } from '../partNumberFindForm/partNumberFindForm.module';
import { AssetFamilyFindFormModule } from '../assetFamilyFindForm/assetFamilyFindForm.module';
import { StockRoomLocFindFormModule } from '../stockRoomLocFindForm/stockRoomLocFindForm.module';

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        GridModule,
        AssetCategoryFindFormModule,
        SupplierFindFormModule,
        CustomerFindFormModule,
        PartNumberFindFormModule,
        AssetFamilyFindFormModule,
        StockRoomLocFindFormModule,
    ],
    declarations: [
        AssetNumberFindFormComponent
    ],
    exports: [
        AssetNumberFindFormComponent
    ]
})
class AssetNumberFindFormModule { }

export { AssetNumberFindFormModule };