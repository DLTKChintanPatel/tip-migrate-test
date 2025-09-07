import { FormsModule } from "@angular/forms";
import { TipTaskPlanCommonComponent } from "./tipTaskPlanCommon.component";
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        TipTaskPlanCommonComponent  // Standalone component imported instead of declared
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [TipTaskPlanCommonComponent],
})
class TipTaskPlanCommonModule {
}

export {TipTaskPlanCommonModule};