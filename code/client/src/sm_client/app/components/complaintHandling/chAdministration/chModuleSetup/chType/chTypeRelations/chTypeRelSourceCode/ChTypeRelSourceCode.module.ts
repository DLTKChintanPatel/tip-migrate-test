import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelSourceCodeComponent } from './ChTypeRelSourceCode.component';
import { chTypeRelSourceCodeState } from './ChTypeRelSourceCode.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "../../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SourceCodeFindFormModule } from "../../../../../../common/findFormAngular/sourceCodeFindForm/sourceCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chTypeRelSourceCodeState
      ]
    }),
    SourceCodeFindFormModule,
  ],
  declarations: [ChTypeRelSourceCodeComponent],
  
})
class ChTypeRelSourceCodeModule { }

export { ChTypeRelSourceCodeModule };
