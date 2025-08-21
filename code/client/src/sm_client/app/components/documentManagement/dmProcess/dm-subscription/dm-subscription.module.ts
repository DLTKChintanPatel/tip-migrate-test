import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipProcessSubscriptionModule } from "../../../tipProcessComponents/tip-process-subscription/tip-process-subscription.module";
import { DmSubscriptionComponent  } from './dm-subscription.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionModule,
        DmSubscriptionComponent
    ],
    exports: [DmSubscriptionComponent],
})
export class DmSubscriptionModule {}