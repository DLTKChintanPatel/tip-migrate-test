import { NgModule } from "@angular/core";
import {FormsModule} from "@angular/forms";
import {ReceivingQuality} from "./receivingQuality.component";
// MIGRATION: State import disabled
// import {ReceivingQualityState} from [state file];
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        GridModule,
        TipAttributeDirectivesModule,
        ReceivingQuality
    ],
})
class ReceivingQualityModule {
}

export {ReceivingQualityModule};