import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
import { caTypeRelProcessCodeState } from "./caTypeRelProcessCode.state";
import { CaTypeRelProcessCode } from "./caTypeRelProcessCode.component";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    ProcessFindFormModule,
    UIRouterModule.forChild({
      states: [
        caTypeRelProcessCodeState
      ]
    }),
  ],
  declarations: [ CaTypeRelProcessCode ],
  entryComponents: []
})
class CaTypeRelProcessCodeModule { }

export { CaTypeRelProcessCodeModule };
