import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ManufacturerFindFormModule } from "../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { PoNumberFindFormModule } from "../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { SupplierFindFormModule } from "../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { SourceIdentificationModule } from "./sourceIdentification/sourceIdentification.module";
import { SourceInspectionComponent } from "./sourceInspection.component";
import { sourceInspectionState } from "./sourceInspection.state";
import { SourceListModule } from "./sourceList/sourceList.module";
import { SourceNcCriteriaSelectModule } from "./sourceNcCriteriaSelect/sourceNcCriteriaSelect.module";
import { SourceResultsModule } from "./sourceResults/sourceResults.module";
import { TipDateFieldModule } from "../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        ManufacturerFindFormModule,
        PoNumberFindFormModule,
        SupplierFindFormModule,
        TipInfoDrilldownModule,
        TipAttachmentBarModule,
        TipAuditTrailModule,
        SourceResultsModule,
        SourceListModule,
        SourceIdentificationModule,
        SourceNcCriteriaSelectModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                sourceInspectionState
            ]
        }),
       
    ],
    declarations: [ SourceInspectionComponent ]
})

export class SourceInspectionModule {};