import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { AuditFindFormComponent } from "./auditFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

import { LocationFindFormModule } from '../locationFindForm/locationFindForm.module';
import { FactoryFindFormModule } from '../factoryFindForm/factoryFindForm.module';
import { CustomerFindFormModule } from '../customerFindForm/customerFindForm.module';
import { ProgramFindFormModule } from '../programFindForm/programFindForm.module';
import { ProjectFindFormModule } from '../projectFindForm/projectFindForm.module';
import { PartGroupFindFormModule } from '../partGroupFindForm/partGroupFindForm.module';
import { SupplierFindFormModule } from '../supplierFindForm/supplierFindForm.module';
import { PartNumberFindFormModule } from '../partNumberFindForm/partNumberFindForm.module';
import { CommodityFindFormModule } from '../commodityFindForm/commodityFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        LocationFindFormModule,
        FactoryFindFormModule,
        CustomerFindFormModule,
        ProgramFindFormModule,
        ProjectFindFormModule,
        PartGroupFindFormModule,
        SupplierFindFormModule,
        PartNumberFindFormModule,
        CommodityFindFormModule,
        TipDateFieldModule
    ],
    declarations: [
        AuditFindFormComponent
    ],
    exports: [
        AuditFindFormComponent
    ],})
class AuditFindFormModule { }

export { AuditFindFormModule };