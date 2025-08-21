import { NgModule } from "@angular/core";
import {FormsModule} from "@angular/forms";
import {PoDelivery} from "./poDelivery.component";
// MIGRATION: State import disabled
// import {PoDeliveryState} from [state file];
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately,
    GridModule
    ],
    declarations: [PoDelivery],})
class PoDeliveryModule {
}

export {PoDeliveryModule};