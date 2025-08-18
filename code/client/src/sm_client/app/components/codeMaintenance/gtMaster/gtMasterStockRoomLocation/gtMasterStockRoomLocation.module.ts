import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { gtMasterStockRoomLocationState } from ...;
import { GtMasterStockRoomLocationComponent } from "./gtMasterStockRoomLocation.component";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { StockRoomLocFindFormModule } from "../../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { DevExtremeModule } from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        TipAttributeDirectivesModule,
        StockRoomLocFindFormModule,
        DevExtremeModule
    ],
    declarations: [GtMasterStockRoomLocationComponent],
})
class GtMasterStockRoomLocationModule {};
export { GtMasterStockRoomLocationModule };