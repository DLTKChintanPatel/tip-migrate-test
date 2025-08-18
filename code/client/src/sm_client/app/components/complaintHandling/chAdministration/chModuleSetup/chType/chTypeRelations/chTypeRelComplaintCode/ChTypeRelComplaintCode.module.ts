import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelComplaintCodeComponent } from './ChTypeRelComplaintCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { chTypeRelComplaintCodeState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ComplaintCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/complaintCodeFindForm/complaintCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ComplaintCodeFindFormModule,
  ],
  declarations: [ChTypeRelComplaintCodeComponent],
  
})
class ChTypeRelComplaintCodeModule { }

export { ChTypeRelComplaintCodeModule };
