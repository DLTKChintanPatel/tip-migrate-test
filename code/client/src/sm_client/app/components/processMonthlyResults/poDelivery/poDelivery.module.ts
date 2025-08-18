import {NgModule} from "@angular/core";
import {} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {PoDelivery} from "./poDelivery.component";
import {PoDeliveryState} from "./poDelivery.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule        GridModule
    ],
    declarations: [PoDelivery]
})
class PoDeliveryModule {
}

export {PoDeliveryModule};