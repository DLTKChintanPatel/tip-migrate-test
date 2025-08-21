import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxTextBoxModule } from "devextreme-angular";
import { CmTypeRelTaskPlanTemplateComponent } from './cmTypeRelTaskPlanTemplate.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TaskPlanTemplateFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/taskPlanTemplateFindForm/taskPlanTemplateFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxTextBoxModule,
        TaskPlanTemplateFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CmTypeRelTaskPlanTemplateComponent
    ],
})
class CmTypeRelTaskPlanTemplateModule { }

export { CmTypeRelTaskPlanTemplateModule };
