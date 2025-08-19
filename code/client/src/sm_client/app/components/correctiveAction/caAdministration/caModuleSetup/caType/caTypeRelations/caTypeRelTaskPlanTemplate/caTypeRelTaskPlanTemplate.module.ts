import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeRelTaskPlanTemplateState } from ...;
import { CaTypeRelTaskPlanTemplate } from "./caTypeRelTaskPlanTemplate.component";
import { CaTaskPlanTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/caTaskPlanTemplateFindForm/caTaskPlanTemplateFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
	CaTaskPlanTemplateFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ CaTypeRelTaskPlanTemplate ],
  
})
class CaTypeRelTaskPlanTemplateModule { }

export { CaTypeRelTaskPlanTemplateModule };
