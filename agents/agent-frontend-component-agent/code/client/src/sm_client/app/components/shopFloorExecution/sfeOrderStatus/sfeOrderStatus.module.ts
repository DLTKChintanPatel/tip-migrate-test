import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SfeOrderStatusComponent } from "./sfeOrderStatus.component";
import { sfeOrderStatusState } from "./sfeOrderStatus.state";



@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        UIRouterModule.forChild({
          states: [
            sfeOrderStatusState
          ]
        }),
    ],
    declarations: [
        SfeOrderStatusComponent
    ],
    exports: [
        SfeOrderStatusComponent
    ]
})
export class SfeOrderStatusModule {}