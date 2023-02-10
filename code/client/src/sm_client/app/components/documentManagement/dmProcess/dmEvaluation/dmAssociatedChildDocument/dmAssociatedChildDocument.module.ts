import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";

import { DmAssociatedChildDocument } from './dmAssociatedChildDocument.component';
import { dmAssociatedChildDocumentState } from './dmAssociatedChildDocument.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DmNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dmNumberFindForm/dmNumberFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipAuditTrailModule } from "src/sm_client/app/components/tipProcessComponents/tip-audit-trail/tip-audit-trail.module";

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
  entryComponents: []
})
class DmAssociatedChildDocumentModule { }

export { DmAssociatedChildDocumentModule };
