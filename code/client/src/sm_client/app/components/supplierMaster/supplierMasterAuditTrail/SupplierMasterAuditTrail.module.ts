import { NgModule  } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SupplierMasterAuditTrailComponent } from "./supplierMasterAuditTrail.component";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttachmentBarModule,
        TipDownloadFileModule,
        SupplierMasterAuditTrailComponent  // Standalone component imported instead of declared
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [SupplierMasterAuditTrailComponent],
})
export class SupplierMasterAuditTrailModule {};