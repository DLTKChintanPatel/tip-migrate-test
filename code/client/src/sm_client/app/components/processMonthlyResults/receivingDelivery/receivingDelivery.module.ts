import {NgModule} from "@angular/core";
import {} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ReceivingDelivery} from "./receivingDelivery.component";
import {ReceivingDeliveryState} from "./receivingDelivery.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule        GridModule
    ],
    declarations: [ReceivingDelivery]
})
class ReceivingDeliveryModule {
}

export {ReceivingDeliveryModule};