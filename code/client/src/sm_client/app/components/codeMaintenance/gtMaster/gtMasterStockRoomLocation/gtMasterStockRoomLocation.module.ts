import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { gtMasterStockRoomLocationState } from "./gtMasterStockRoomLocation.state";
import { GtMasterStockRoomLocationComponent } from "./gtMasterStockRoomLocation.component";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { StockRoomLocFindFormModule } from "../../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { DevExtremeModule } from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [gtMasterStockRoomLocationState]
        }),
        GridModule,
        TipAttributeDirectivesModule,
        StockRoomLocFindFormModule,
        DevExtremeModule,
    ],
    declarations: [GtMasterStockRoomLocationComponent],
})
class GtMasterStockRoomLocationModule {};
export { GtMasterStockRoomLocationModule };