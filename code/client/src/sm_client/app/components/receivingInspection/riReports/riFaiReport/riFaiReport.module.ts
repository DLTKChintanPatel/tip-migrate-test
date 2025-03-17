import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RiFaiReport }  from './riFaiReport.component';
import { riFaiReportState } from './riFaiReport.state';
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ManufacturerFindFormModule } from "../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
@NgModule({
  imports: [
    TipAttributeDirectivesModule,
    FormsModule,
		TipTrimSpaceModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riFaiReportState
      ]
    }),
    PartNumberFindFormModule,
    ManufacturerFindFormModule,
    SupplierFindFormModule,
  ],
  declarations: [ RiFaiReport ],
  
})
class RiFaiReportModule { }

export { RiFaiReportModule };
