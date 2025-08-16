import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
import { caTypeRelStandardTextState } from "./caTypeRelStandardText.state";
import { CaTypeRelStandardText } from "./caTypeRelStandardText.component";
import { CaStdTextsFindFormModule } from "../../../../../../common/findFormAngular/caStdTextsFindForm/caStdTextsFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
	CaStdTextsFindFormModule,
    UIRouterModule.forChild({
      states: [
        caTypeRelStandardTextState
      ]
    }),
  ],
  declarations: [ CaTypeRelStandardText ],
  
})
class CaTypeRelStandardTextModule { }

export { CaTypeRelStandardTextModule };
