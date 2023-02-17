import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelProgramCodeComponent } from './ChTypeRelProgramCode.component';
import { chTypeRelProgramCodeState } from './ChTypeRelProgramCode.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chTypeRelProgramCodeState
      ]
    }),
    ProgramFindFormModule,
  ],
  declarations: [ChTypeRelProgramCodeComponent],
  entryComponents: []
})
class ChTypeRelProgramCodeModule { }

export { ChTypeRelProgramCodeModule };
