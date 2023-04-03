import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SupplierMasterAuditTrailComponent } from "./supplierMasterAuditTrail.component";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttachmentBarModule,
        TipDownloadFileModule,
    ],
    declarations: [SupplierMasterAuditTrailComponent],
    exports: [SupplierMasterAuditTrailComponent],
})
export class SupplierMasterAuditTrailModule{};