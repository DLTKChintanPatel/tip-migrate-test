import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaTypeRelTaskPlanTemplate } from "./caTypeRelTaskPlanTemplate.component";
import { CaTaskPlanTemplateFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/caTaskPlanTemplateFindForm/caTaskPlanTemplateFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        CaTaskPlanTemplateFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        // CaTypeRelTaskPlanTemplate removed - standalone components don't need wrapper modules
    ],
    declarations: [
        // CaTypeRelTaskPlanTemplate removed - standalone components cannot be declared
    ],
    exports: [
        // CaTypeRelTaskPlanTemplate removed - standalone component used directly
    ]
})
export class CaTypeRelTaskPlanTemplateModule { }
