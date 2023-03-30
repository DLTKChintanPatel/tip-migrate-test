import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { ComplaintFindFormComponent } from "./complaintFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

import { PartNumberFindFormModule } from '../partNumberFindForm/partNumberFindForm.module';
import { ProductGroupFindFormModule } from '../productGroupFindForm/productGroupFindForm.module';
import { ProjectFindFormModule } from '../projectFindForm/projectFindForm.module';
import { ProgramFindFormModule } from '../programFindForm/programFindForm.module';
import { CustomerFindFormModule } from '../customerFindForm/customerFindForm.module';

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        PartNumberFindFormModule,
        ProductGroupFindFormModule,
        ProjectFindFormModule,
        ProgramFindFormModule,
        CustomerFindFormModule,
    ],
    declarations: [
        ComplaintFindFormComponent
    ],
    exports: [
        ComplaintFindFormComponent
    ]
})
class ComplaintFindFormModule { }

export { ComplaintFindFormModule };