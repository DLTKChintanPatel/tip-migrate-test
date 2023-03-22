import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SmProcessCapabilityComponent } from "./smProcessCapability.component";
import { smProcessCapabilityState } from "./smProcessCapability.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxHtmlEditorComponent,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
          states: [smProcessCapabilityState]
        }),
    ],
    declarations: [SmProcessCapabilityComponent],
    exports: []
})
export class SmProcessCapabilityModule {}
