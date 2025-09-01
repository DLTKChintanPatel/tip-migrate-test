import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipAuditTrailModule } from '../../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module';
import { CustomerFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module';
import { SupplierFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./dmRelease').then(m => m., )
  }
]),
        DmRelease
    ],
})
export class DmReleaseModule { }