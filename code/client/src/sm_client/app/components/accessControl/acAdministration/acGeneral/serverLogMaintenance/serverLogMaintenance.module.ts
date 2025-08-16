import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { serverLogMaintenanceState } from './serverLogMaintenance.state';
import { ServerLogMaintenance } from "./serverLogMaintenance.component";
import { FormsModule } from "@angular/forms";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                serverLogMaintenanceState
            ]
        }),
    ],
    declarations: [ ServerLogMaintenance ]
})

export class ServerLogMaintenanceModule {};