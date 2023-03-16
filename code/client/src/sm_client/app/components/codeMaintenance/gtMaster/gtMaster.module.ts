import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GtMasterComponent } from "./gtMaster.component";
import { gtMasterState } from "./gtMaster.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [gtMasterState]
        }),
    ],
    declarations: [GtMasterComponent],
})

class GtMasterModule {};
export { GtMasterModule };
