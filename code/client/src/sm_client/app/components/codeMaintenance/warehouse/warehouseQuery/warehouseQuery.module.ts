import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { warehouseQueryState } from ...;
import { WarehouseQuery } from "./warehouseQuery.component";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule } from "devextreme-angular";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";


@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        LocationFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        DxCheckBoxModule,],
    declarations: [ WarehouseQuery ]
})

export class WarehouseQueryModule {};