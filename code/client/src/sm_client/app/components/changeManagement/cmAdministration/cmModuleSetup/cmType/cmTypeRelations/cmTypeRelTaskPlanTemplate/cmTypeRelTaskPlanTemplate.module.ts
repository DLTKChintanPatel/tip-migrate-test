import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxTextBoxModule } from "devextreme-angular";
import { CmTypeRelTaskPlanTemplateComponent } from './cmTypeRelTaskPlanTemplate.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { cmTypeRelTaskPlanTemplateState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TaskPlanTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/taskPlanTemplateFindForm/taskPlanTemplateFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxTextBoxModule,
    TaskPlanTemplateFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [CmTypeRelTaskPlanTemplateComponent],
  
})
class CmTypeRelTaskPlanTemplateModule { }

export { CmTypeRelTaskPlanTemplateModule };
