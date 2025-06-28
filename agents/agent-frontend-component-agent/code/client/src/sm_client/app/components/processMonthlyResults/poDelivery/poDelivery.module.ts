import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {PoDelivery} from "./poDelivery.component";
import {PoDeliveryState} from "./poDelivery.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                PoDeliveryState
            ]
        }),
        GridModule,
    ],
    declarations: [PoDelivery]
})
class PoDeliveryModule {
}

export {PoDeliveryModule};