import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipProcessSubscriptionModule } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.module";
import { FmeSubscriptionComponent  } from './fme-subscription.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionModule
    ],
    declarations: [FmeSubscriptionComponent],
    exports: [FmeSubscriptionComponent],})
export class FmeUsubscriptionModule {}