import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
import { caTypeRelTaskPlanTemplateState } from "./caTypeRelTaskPlanTemplate.state";
import { CaTypeRelTaskPlanTemplate } from "./caTypeRelTaskPlanTemplate.component";
import { CaTaskPlanTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/caTaskPlanTemplateFindForm/caTaskPlanTemplateFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
	CaTaskPlanTemplateFindFormModule,
    UIRouterModule.forChild({
      states: [
        caTypeRelTaskPlanTemplateState
      ]
    }),
  ],
  declarations: [ CaTypeRelTaskPlanTemplate ],
  entryComponents: []
})
class CaTypeRelTaskPlanTemplateModule { }

export { CaTypeRelTaskPlanTemplateModule };
