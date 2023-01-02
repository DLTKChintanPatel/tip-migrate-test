import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
import { caTypeRelCorrectiveActionState } from "./caTypeRelCorrectiveAction.state";
import { CaTypeRelCorrectiveAction } from "./caTypeRelCorrectiveAction.component";
import { CaCodeFindFormModule } from "../../../../../../common/findFormAngular/caCodeFindForm/caCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    CaCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        caTypeRelCorrectiveActionState
      ]
    }),
  ],
  declarations: [ CaTypeRelCorrectiveAction ],
  entryComponents: []
})
class CaTypeRelCorrectiveActionModule { }

export { CaTypeRelCorrectiveActionModule };
