import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChForceCodeUsageComponent } from "./chForceCodeUsage.component";
import { chForceCodeUsageState } from "./chForceCodeUsage.state";

@NgModule({
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        UIRouterModule,
        UIRouterModule.forChild({
            states: [
                chForceCodeUsageState
            ],
        }),
    ],
    declarations: [ChForceCodeUsageComponent]
})

class ChForceCodeUsageModule {  }

export { ChForceCodeUsageModule };