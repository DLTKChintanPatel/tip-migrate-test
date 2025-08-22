import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { AssetNumberFindFormComponent } from "./assetNumberFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { AssetCategoryFindFormModule } from '../assetCategoryFindForm/assetCategoryFindForm.module';
import { SupplierFindFormModule } from '../supplierFindForm/supplierFindForm.module';
import { CustomerFindFormModule } from '../customerFindForm/customerFindForm.module';
import { PartNumberFindFormModule } from '../partNumberFindForm/partNumberFindForm.module';
import { AssetFamilyFindFormModule } from '../assetFamilyFindForm/assetFamilyFindForm.module';
import { StockRoomLocFindFormModule } from '../stockRoomLocFindForm/stockRoomLocFindForm.module';
import { TipTreeListModule } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module';
import { LocationFindFormModule } from "../locationFindForm/locationFindForm.module";

import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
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
        LocationFindFormModule,
        TipTreeListModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        AssetNumberFindFormComponent
    ],
    exports: [
        AssetNumberFindFormComponent
    ],
})
class AssetNumberFindFormModule { }

export { AssetNumberFindFormModule };