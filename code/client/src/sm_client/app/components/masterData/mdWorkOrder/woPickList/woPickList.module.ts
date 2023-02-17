import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { WOPickListComponent } from "./woPickList.component";
import { woPickListState } from "./woPickList.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                woPickListState
              ]
        })

    ],
    declarations: [
        WOPickListComponent
    ],
    entryComponents: []
})
class WOPickListModule {};

export { WOPickListModule };