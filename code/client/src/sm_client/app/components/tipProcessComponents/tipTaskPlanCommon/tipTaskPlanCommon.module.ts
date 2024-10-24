import { FormsModule } from "@angular/forms";
import { TipTaskPlanCommonComponent } from "./tipTaskPlanCommon.component";
import { CommonModule } from "@angular/common";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NgModule } from "@angular/core";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule
    ],
    declarations: [TipTaskPlanCommonComponent],
    exports: [TipTaskPlanCommonComponent]
})
class TipTaskPlanCommonModule {
}

export {TipTaskPlanCommonModule};