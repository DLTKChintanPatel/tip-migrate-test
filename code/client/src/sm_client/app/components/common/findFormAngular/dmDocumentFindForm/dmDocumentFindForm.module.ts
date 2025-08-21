import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { DmDocumentFindFormComponent } from "./dmDocumentFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

import { PartNumberFindFormModule } from '../partNumberFindForm/partNumberFindForm.module';
import { LocationFindFormModule } from '../locationFindForm/locationFindForm.module';
import { DepartmentFindFormModule } from '../departmentFindForm/departmentFindForm.module';
import { LoginIdFindFormModule } from '../loginIdFindForm/loginIdFindForm.module';
import { CustomerFindFormModule } from '../customerFindForm/customerFindForm.module';
import { ProjectFindFormModule } from '../projectFindForm/projectFindForm.module';
import { FactoryFindFormModule } from '../factoryFindForm/factoryFindForm.module';
import { ProgramFindFormModule } from '../programFindForm/programFindForm.module';
import { ContractFindFormModule } from '../contractFindForm/contractFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        PartNumberFindFormModule,
        LocationFindFormModule,
        DepartmentFindFormModule,
        LoginIdFindFormModule,
        CustomerFindFormModule,
        ProjectFindFormModule,
        FactoryFindFormModule,
        ProgramFindFormModule,
        ContractFindFormModule,
        TipDateFieldModule
    ],
    declarations: [
        DmDocumentFindFormComponent
    ],
    exports: [
        DmDocumentFindFormComponent
    ],})
class DmDocumentFindFormModule { }

export { DmDocumentFindFormModule };