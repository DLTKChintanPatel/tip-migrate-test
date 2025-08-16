import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";
import { CmTypeRelTaskPlanTemplateComponent } from './cmTypeRelTaskPlanTemplate.component';
import { cmTypeRelTaskPlanTemplateState } from './cmTypeRelTaskPlanTemplate.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';
import { TaskPlanTemplateFindFormModule } from "../../../../../../common/findFormAngular/taskPlanTemplateFindForm/taskPlanTemplateFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxTextBoxModule,
    TaskPlanTemplateFindFormModule,
    UIRouterModule.forChild({
      states: [ cmTypeRelTaskPlanTemplateState ],
    }),
  ],
  declarations: [CmTypeRelTaskPlanTemplateComponent],
  
})
class CmTypeRelTaskPlanTemplateModule { }

export { CmTypeRelTaskPlanTemplateModule };
