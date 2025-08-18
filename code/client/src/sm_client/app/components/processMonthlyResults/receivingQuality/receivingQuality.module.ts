import {NgModule} from "@angular/core";
import {} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ReceivingQuality} from "./receivingQuality.component";
import {ReceivingQualityState} from "./receivingQuality.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";
import {TipAttributeDirectivesModule} from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule        GridModule,
        TipAttributeDirectivesModule
    ],
    declarations: [ReceivingQuality]
})
class ReceivingQualityModule {
}

export {ReceivingQualityModule};