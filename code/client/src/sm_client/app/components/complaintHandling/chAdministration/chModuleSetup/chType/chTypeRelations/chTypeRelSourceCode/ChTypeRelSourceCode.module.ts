import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelSourceCodeComponent } from './ChTypeRelSourceCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { chTypeRelSourceCodeState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SourceCodeFindFormModule,
  ],
  declarations: [ChTypeRelSourceCodeComponent],
  
})
class ChTypeRelSourceCodeModule { }

export { ChTypeRelSourceCodeModule };
