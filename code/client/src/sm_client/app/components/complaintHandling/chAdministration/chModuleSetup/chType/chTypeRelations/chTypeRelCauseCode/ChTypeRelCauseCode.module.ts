import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";

import { ChTypeRelCauseCodeComponent } from './ChTypeRelCauseCode.component';
import { chTypeRelCauseCodeState } from './ChTypeRelCauseCode.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "../../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CauseCodeFindFormModule } from "../../../../../../common/findFormAngular/causeCodeFindForm/causeCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxTextBoxModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chTypeRelCauseCodeState
      ]
    }),
    CauseCodeFindFormModule,
  ],
  declarations: [ChTypeRelCauseCodeComponent],
  
})
class ChTypeRelCauseCodeModule { }

export { ChTypeRelCauseCodeModule };
