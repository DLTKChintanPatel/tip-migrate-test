import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { ProgramToNotificationRelationQueryComponent } from "./programToNotificationRelationQuery.component";
import { ProgramFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GenericCodeMaintenanceQueryModule,GenericCodeMaintenanceQueryButtonRowModule,
        ProgramFindFormModule],
    declarations: [ ProgramToNotificationRelationQueryComponent ],})

class ProgramToNotificationRelationQueryModule { }

export { ProgramToNotificationRelationQueryModule };