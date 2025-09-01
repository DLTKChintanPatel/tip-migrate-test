import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule } from "devextreme-angular/ui/html-editor";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { WhyPopUpAuditComponent  } from './5whyAuditTrail.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        DxHtmlEditorModule,
        RouterModule.forChild([])  // Modal component - no routing needed
    ],
    declarations: [
        WhyPopUpAuditComponent
    ],
    exports: [
        WhyPopUpAuditComponent
    ],
})

class  WhyPopUpAuditModule {  }

export { WhyPopUpAuditModule };