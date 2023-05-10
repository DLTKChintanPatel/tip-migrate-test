import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
// import { MassUpdateRouteState } from "./massUpdateRoute.state"
import { MassUpdateWorkOrderController } from "./massUpdateWorkOrder.component";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GridModule,
        TipAttachmentBarModule,
        // UIRouterModule.forChild({
        //     states: [
        //         MassUpdateRouteState
        //       ]
        // })

    ],
    declarations: [
        MassUpdateWorkOrderController
    ],
    exports: [
        MassUpdateWorkOrderController
    ],
})
class MassUpdateWorkOrderModule {};

export { MassUpdateWorkOrderModule };
