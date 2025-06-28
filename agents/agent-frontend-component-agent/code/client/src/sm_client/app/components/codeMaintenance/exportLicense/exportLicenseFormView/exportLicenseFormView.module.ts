import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { exportLicenseFormViewState } from './exportLicenseFormView.state';
import { ExportLicenseFormView } from './exportLicenseFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { ExportClassificationFindFormModule } from '../../../common/findFormAngular/exportClassificationFindForm/exportClassificationFindForm.module';
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipDateFieldModule } from '../../../tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    declarations: [ExportLicenseFormView],
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        DxCheckBoxModule,
        CommonModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        GridModule,
        ExportClassificationFindFormModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                exportLicenseFormViewState
            ]
        }),
        TipInfoDrilldownModule
    ]
})
class ExportLicenseFormViewModule { }

export { ExportLicenseFormViewModule };
