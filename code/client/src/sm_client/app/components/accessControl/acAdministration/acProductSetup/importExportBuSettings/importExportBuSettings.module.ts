import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ExportImportLogModule } from "./exportImportLog/exportImportLog.module";
import { ImportExportBuSettingsComponent } from "./importExportBuSettings.component";
import { importExportBuSettingsState } from "./importExportBuSettings.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                importExportBuSettingsState,
            ],
        }),
        ExportImportLogModule,
    ],
    declarations: [ImportExportBuSettingsComponent]
})

export class ImportExportBuSettingsModule {  }