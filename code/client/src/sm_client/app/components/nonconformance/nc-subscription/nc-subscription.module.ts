import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipProcessSubscriptionModule } from "../../tipProcessComponents/tip-process-subscription/tip-process-subscription.module";
import { NcSubscriptionComponent  } from './nc-subscription.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipProcessSubscriptionModule
    ],
    declarations: [
        NcSubscriptionComponent
    ],
    exports: [NcSubscriptionComponent],
})
export class NcSubscriptionModule {}