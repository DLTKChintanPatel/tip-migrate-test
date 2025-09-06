import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipInfoDrilldownComponent  } from './tipInfoDrilldown.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipInfoDrilldownComponent
    ],
    exports: [
        TipInfoDrilldownComponent
    ],
})
class TipInfoDrilldownModule { }

export { TipInfoDrilldownModule };