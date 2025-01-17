import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { SmProcessCapabilityComponent } from "./smProcessCapability.component";
import { smProcessCapabilityState } from "./smProcessCapability.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
          states: [smProcessCapabilityState]
        }),
    ],
    declarations: [SmProcessCapabilityComponent],
    exports: []
})
export class SmProcessCapabilityModule {}
