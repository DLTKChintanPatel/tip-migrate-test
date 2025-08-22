// LINT_TAG 6F57EDA60F7463AD035BE684E61132307FA87BF9E3A26F3DF3596BA3EA2570F4
import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxHtmlEditorModule } from "devextreme-angular";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { MassUpdateWorkOrderComponent  } from './massUpdateWorkOrder.component';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        FindFormModule,
        BrowserModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        MassUpdateWorkOrderComponent
    ],
    exports: [
        MassUpdateWorkOrderComponent
    ],
})
class MassUpdateWorkOrderModule { }

export { MassUpdateWorkOrderModule };
