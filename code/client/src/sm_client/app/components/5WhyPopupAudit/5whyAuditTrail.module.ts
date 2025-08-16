import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from "../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule } from "devextreme-angular/ui/html-editor";
import { WhyPopUpAuditComponent } from "./5whyauditTrail.component";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        DxHtmlEditorModule
    ],
    declarations: [WhyPopUpAuditComponent],
    exports: [
        WhyPopUpAuditComponent
    ]
})

class  WhyPopUpAuditModule {  }

export { WhyPopUpAuditModule };