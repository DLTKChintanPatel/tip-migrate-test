import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipTreeListModule } from "../../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { BusinessUnitListComponent } from "./businessUnitList.component";
import { businessUnitListState } from "./businessUnitList.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTreeListModule,
        UIRouterModule.forChild({
            states: [
                businessUnitListState
            ]
        }),
    ],
    declarations: [ BusinessUnitListComponent ]
})

export class BusinessUnitListModule {};