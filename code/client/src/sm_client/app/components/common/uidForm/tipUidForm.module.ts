// LINT_TAG 1BBFB7CD88E78ADE019C28310DA1D85834270DF8C6A3F091D72546EABF1CEDC0
'use strict';
import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { CustomerFindFormModule } from "../findFormAngular/customerFindForm/customerFindForm.module";
import { FindFormModule } from "../findFormAngular/genericFindForm/findForm.module";
import { FindFormGridModule } from "../findFormAngular/genericFindForm/findFormGrid/findFormGrid.module";
import { SupplierFindFormModule } from "../findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipUidFormComponent } from "./tipUidForm.component";
import { CommonModule } from "@angular/common";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
        CustomerFindFormModule,
        SupplierFindFormModule,
        GridModule,
        TipDownloadFileModule,
        TipDateFieldModule,
        TipUidFormComponent
    ],
    exports: [
        TipUidFormComponent
    ],
})
class TipUidFormModule { }

export { TipUidFormModule };