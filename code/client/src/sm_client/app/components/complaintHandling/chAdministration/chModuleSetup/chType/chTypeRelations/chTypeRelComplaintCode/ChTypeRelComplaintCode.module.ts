import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { ChTypeRelComplaintCodeComponent } from './ChTypeRelComplaintCode.component';
import { chTypeRelComplaintCodeState } from './ChTypeRelComplaintCode.state';
import { GridModule } from '../../../../../../tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "../../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ComplaintCodeFindFormModule } from "../../../../../../common/findFormAngular/complaintCodeFindForm/complaintCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        chTypeRelComplaintCodeState
      ]
    }),
    ComplaintCodeFindFormModule,
  ],
  declarations: [ChTypeRelComplaintCodeComponent],
  
})
class ChTypeRelComplaintCodeModule { }

export { ChTypeRelComplaintCodeModule };
