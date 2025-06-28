

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { IpMainListComponent } from "./ipMainList.component";
import { ipMainListState } from "./ipMainList.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxCheckBoxModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
            states: [
                ipMainListState
            ]
        }),
    ],
    declarations: [ IpMainListComponent ]
})

export class IpMainListModule {};