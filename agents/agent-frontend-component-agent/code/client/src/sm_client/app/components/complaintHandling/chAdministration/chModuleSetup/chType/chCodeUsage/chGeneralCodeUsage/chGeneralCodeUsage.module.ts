import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChGeneralCodeUsageComponent } from "./chGeneralCodeUsage.component";
import { chGeneralCodeUsageState } from "./chGeneralCodeUsage.state";

@NgModule({
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        UIRouterModule,
        UIRouterModule.forChild({
            states: [
                chGeneralCodeUsageState
            ],
        }),
    ],
    declarations: [ChGeneralCodeUsageComponent]
})

class ChGeneralCodeUsageModule {  }

export { ChGeneralCodeUsageModule };