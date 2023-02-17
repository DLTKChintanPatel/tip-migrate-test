import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { WOBomComponent } from "./woBom.component";
import { woBomState } from "./woBom.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                woBomState
              ]
        })

    ],
    declarations: [
        WOBomComponent
    ],
    entryComponents: []
})
class WOBomModule {};

export { WOBomModule };