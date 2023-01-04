import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
import { caTypeRelCauseCodeState } from "./caTypeRelCauseCode.state";
import { CaTypeRelCauseCode } from "./caTypeRelCauseCode.component";
import { CauseCodeFindFormModule } from "../../../../../../common/findFormAngular/causeCodeFindForm/causeCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    CauseCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        caTypeRelCauseCodeState
      ]
    }),
  ],
  declarations: [ CaTypeRelCauseCode ],
  entryComponents: []
})
class CaTypeRelCauseCodeModule { }

export { CaTypeRelCauseCodeModule };
