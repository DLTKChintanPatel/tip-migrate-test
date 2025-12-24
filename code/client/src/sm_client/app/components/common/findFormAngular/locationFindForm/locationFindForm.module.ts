import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { LocationFindFormComponent } from "./locationFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        CommonModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
        LoginIdFindFormModule,
        LocationFindFormComponent  // Import standalone component
    ],
    declarations: [
        // LocationFindFormComponent removed - standalone components cannot be declared
    ],
    exports: [
        LocationFindFormComponent
    ],
})
export class LocationFindFormModule { }