import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// import { supplierCategoryState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SupplierCategoryComponent],
})
