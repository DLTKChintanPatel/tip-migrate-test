import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { ComplaintFindFormComponent } from "./complaintFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

import { PartNumberFindFormModule } from '../partNumberFindForm/partNumberFindForm.module';
import { ProductGroupFindFormModule } from '../productGroupFindForm/productGroupFindForm.module';
import { ProjectFindFormModule } from '../projectFindForm/projectFindForm.module';
import { ProgramFindFormModule } from '../programFindForm/programFindForm.module';
import { CustomerFindFormModule } from '../customerFindForm/customerFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        CommonModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        PartNumberFindFormModule,
        ProductGroupFindFormModule,
        ProjectFindFormModule,
        ProgramFindFormModule,
        CustomerFindFormModule,
        TipDateFieldModule,
        ComplaintFindFormComponent
    ],
    exports: [
        ComplaintFindFormComponent
    ],
})
class ComplaintFindFormModule { }

export { ComplaintFindFormModule };