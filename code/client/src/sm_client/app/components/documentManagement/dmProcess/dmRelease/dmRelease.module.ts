import { TipDateFieldModule } from './../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DmRelease } from "./dmRelease.component";
import { dmReleaseState } from "./dmRelease.state";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipAuditTrailModule } from '../../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module';
import { CustomerFindFormModule } from '../../../common/findFormAngular/customerFindForm/customerFindForm.module';
import { SupplierFindFormModule } from '../../../common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { ReassigneeFindFormModule } from '../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      TipAttachmentBarModule,
      DxHtmlEditorModule,
      TipDateFieldModule,
      TipAttributeDirectivesModule,
      TipAuditTrailModule,
      DxTextBoxModule,
      CustomerFindFormModule,
      SupplierFindFormModule,
      ReassigneeFindFormModule,
      UIRouterModule.forChild({
        states: [
          dmReleaseState
        ]
      }),
    ],
    declarations: [ DmRelease ],
  })
export class DmReleaseModule { }