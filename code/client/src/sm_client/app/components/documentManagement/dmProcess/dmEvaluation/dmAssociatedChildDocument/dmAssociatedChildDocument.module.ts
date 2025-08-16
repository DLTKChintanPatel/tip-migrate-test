import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";

import { DmAssociatedChildDocument } from './dmAssociatedChildDocument.component';
import { dmAssociatedChildDocumentState } from './dmAssociatedChildDocument.state';
import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { DmNumberFindFormModule } from "../../../../common/findFormAngular/dmNumberFindForm/dmNumberFindForm.module";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipAuditTrailModule } from "../../../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxTextBoxModule,
    GridModule,
    DmNumberFindFormModule,
    TipAttributeDirectivesModule,
    TipAuditTrailModule,
    UIRouterModule.forChild({
      states: [
        dmAssociatedChildDocumentState
      ]
    }),
  ],
  declarations: [DmAssociatedChildDocument],
  
})
class DmAssociatedChildDocumentModule { }

export { DmAssociatedChildDocumentModule };
