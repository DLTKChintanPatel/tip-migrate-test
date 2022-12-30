import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
import { caTypeRelDefectLocationState } from "./caTypeRelDefectLocation.state";
import { CaTypeRelDefectLocation } from "./caTypeRelDefectLocation.component";
import { DefectLocationFindFormModule } from "../../../../../../common/findFormAngular/defectLocationFindForm/defectLocationFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    DefectLocationFindFormModule,
    UIRouterModule.forChild({
      states: [
        caTypeRelDefectLocationState
      ]
    }),
  ],
  declarations: [ CaTypeRelDefectLocation ],
  entryComponents: []
})
class CaTypeRelDefectLocationModule { }

export { CaTypeRelDefectLocationModule };
