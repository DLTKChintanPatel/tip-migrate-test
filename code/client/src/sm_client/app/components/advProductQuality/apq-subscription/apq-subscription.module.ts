import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipProcessSubscriptionModule } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.module";
import { ApqSubscriptionComponent  } from './apq-subscription.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionModule
    ],
    declarations: [
        ApqSubscriptionComponent
    ],
    exports: [ApqSubscriptionComponent],
})
export class ApqSubscriptionModule {}