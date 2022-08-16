import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { warehouseFormViewState } from "./warehouseFormView.state";
import { WarehouseFormView } from "./warehouseFormView.component";
import { FormsModule } from "@angular/forms";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { DxCheckBoxModule } from "devextreme-angular";


@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                warehouseFormViewState
            ]
        }),
        LocationFindFormModule,
        DxCheckBoxModule,
    ],
    declarations: [ WarehouseFormView ]
})

export class WarehouseFormViewModule {};