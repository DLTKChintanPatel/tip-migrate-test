import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { WOSerialNumbersComponent } from "./woSerialNumbers.component";
import { woSerialNumbersState } from "./woSerialNumbers.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                woSerialNumbersState
              ]
        })

    ],
    declarations: [
        WOSerialNumbersComponent
    ],
})
class WOSerialNumbersModule {};

export { WOSerialNumbersModule };