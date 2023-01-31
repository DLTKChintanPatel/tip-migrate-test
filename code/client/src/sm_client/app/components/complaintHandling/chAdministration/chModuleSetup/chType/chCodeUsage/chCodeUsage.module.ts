import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChCodeUsageComponent } from "./chCodeUsage.component";
import { chCodeUsageState } from "./chCodeUsage.state";
import { ChForceCodeUsageModule } from "./chForceCodeUsage/chForceCodeUsage.module";
import { ChGeneralCodeUsageModule } from "./chGeneralCodeUsage/chGeneralCodeUsage.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                chCodeUsageState
            ],
        }),
        ChForceCodeUsageModule,
        ChGeneralCodeUsageModule,
    ],
    declarations: [ChCodeUsageComponent]
})

class ChCodeUsageModule {  }

export { ChCodeUsageModule };