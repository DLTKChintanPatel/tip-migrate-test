import { NgModule } from "@angular/core";
import {FormsModule} from "@angular/forms";
import {ReceivingDelivery} from "./receivingDelivery.component";
// MIGRATION: State import disabled
// import {ReceivingDeliveryState} from [state file];
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately,
    GridModule
    ],
    declarations: [ReceivingDelivery],})
class ReceivingDeliveryModule {
}

export {ReceivingDeliveryModule};