import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipProcessSubscriptionModule } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.module";
import { RskSubscriptionComponent  } from './rsk-subscription.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionModule
    ],
    declarations: [RskSubscriptionComponent],
    exports: [RskSubscriptionComponent],})
export class RskUsubscriptionModule {}