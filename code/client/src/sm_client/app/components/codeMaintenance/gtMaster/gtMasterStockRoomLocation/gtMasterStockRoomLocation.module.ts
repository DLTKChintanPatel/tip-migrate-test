import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GtMasterStockRoomLocationComponent } from "./gtMasterStockRoomLocation.component";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { StockRoomLocFindFormModule } from "../../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { DxDataGridModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        TipAttributeDirectivesModule,
        StockRoomLocFindFormModule,
        DxDataGridModule
    ],
    declarations: [GtMasterStockRoomLocationComponent],})
class GtMasterStockRoomLocationModule {};
export { GtMasterStockRoomLocationModule };