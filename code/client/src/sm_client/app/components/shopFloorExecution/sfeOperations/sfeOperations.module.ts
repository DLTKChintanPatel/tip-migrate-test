import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SfeOperationsComponent } from "./sfeOperations.component";
import { sfeOperationsState } from "./sfeOperations.state";


@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        UIRouterModule.forChild({
          states: [
            sfeOperationsState
          ]
        }),
    ],
    declarations: [
        SfeOperationsComponent
    ],
    exports: [
        SfeOperationsComponent
    ]
})
export class SfeOperationsModule {}