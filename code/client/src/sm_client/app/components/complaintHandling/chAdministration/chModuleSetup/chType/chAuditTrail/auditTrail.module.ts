import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AuditTrailComponent } from "./auditTrail.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule } from "devextreme-angular/ui/html-editor";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        DxHtmlEditorModule
    ],
    declarations: [AuditTrailComponent],
    exports: [
        AuditTrailComponent
    ]
})

class AuditTrailModule {  }

export { AuditTrailModule };