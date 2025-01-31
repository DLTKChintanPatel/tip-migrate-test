import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { warehouseQueryState } from "./warehouseQuery.state";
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
        UIRouterModule.forChild({
            states: [
                warehouseQueryState
            ]
        }),
        DxCheckBoxModule
    ],
    declarations: [ WarehouseQuery ]
})

export class WarehouseQueryModule {};