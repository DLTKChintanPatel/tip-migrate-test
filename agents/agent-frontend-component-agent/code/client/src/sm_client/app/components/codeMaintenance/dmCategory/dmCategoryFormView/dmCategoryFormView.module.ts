import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DmCategoryFormView } from "./dmCategoryFormView.component";
import { dmCategoryFormViewState } from "./dmCategoryFormView.state";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    DxTextBoxModule,
    ReassigneeFindFormModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        dmCategoryFormViewState
      ]
    }),
  ],
  declarations: [DmCategoryFormView]
})
class DmCategoryFormViewModule { }

export { DmCategoryFormViewModule };
