import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule } from "devextreme-angular/ui/html-editor";
import { WhyPopUpAuditComponent } from "./5whyauditTrail.component";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        DxHtmlEditorModule,
        RouterModule.forChild([])
    ],
    declarations: [
        WhyPopUpAuditComponent
    ],
    exports: [
        WhyPopUpAuditComponent
    ]
})

class  WhyPopUpAuditModule {  }

export { WhyPopUpAuditModule };