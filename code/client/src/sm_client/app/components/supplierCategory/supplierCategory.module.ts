import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { supplierCategoryState } from "./supplierCategory.state";
import { SupplierCategoryComponent } from "./supplierCategory.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { LoginIdFindFormModule } from "../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { SupplierCategoryUiConfigModule } from "./supplierCategoryUiConfig/supplierCategoryUiConfig.module";
import { DownloadModuleTypeSettingsModule } from "../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        LoginIdFindFormModule,
        TipInfoDrilldownModule,
        SupplierCategoryUiConfigModule,
        DownloadModuleTypeSettingsModule,
        UIRouterModule.forChild({
          states: [supplierCategoryState]
        }),
    ],
    declarations: [SupplierCategoryComponent],
})
export class SupplierCategoryModule {}