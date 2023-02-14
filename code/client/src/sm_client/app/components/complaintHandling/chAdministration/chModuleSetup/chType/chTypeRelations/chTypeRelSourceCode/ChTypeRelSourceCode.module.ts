import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelSourceCodeComponent } from './ChTypeRelSourceCode.component';
import { chTypeRelSourceCodeState } from './ChTypeRelSourceCode.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SourceCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/sourceCodeFindForm/sourceCodeFindForm.module";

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
  entryComponents: []
})
class ChTypeRelSourceCodeModule { }

export { ChTypeRelSourceCodeModule };
