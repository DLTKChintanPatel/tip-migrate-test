import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ApqTypeRelTaskPlanTemplate } from './apqTypeRelTaskPlanTemplate.component';
import { apqTypeRelTaskPlanTemplateState } from './apqTypeRelTaskPlanTemplate.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TaskPlanTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/taskPlanTemplateFindForm/taskPlanTemplateFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TaskPlanTemplateFindFormModule,
    UIRouterModule.forChild({
      states: [
        apqTypeRelTaskPlanTemplateState
      ]
    }),
  ],
  declarations: [ApqTypeRelTaskPlanTemplate],
  entryComponents: []
})
class ApqTypeRelTaskPlanTemplateModule { }

export { ApqTypeRelTaskPlanTemplateModule };
