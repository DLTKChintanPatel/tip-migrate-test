import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ReceivingDelivery} from "./receivingDelivery.component";
import {ReceivingDeliveryState} from "./receivingDelivery.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                ReceivingDeliveryState
            ]
        }),
        GridModule,
    ],
    declarations: [ReceivingDelivery]
})
class ReceivingDeliveryModule {
}

export {ReceivingDeliveryModule};