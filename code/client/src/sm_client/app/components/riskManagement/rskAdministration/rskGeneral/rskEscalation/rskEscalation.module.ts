import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RskEscalationQueryModule } from './rskEscalationQuery/rskEscalationQuery.module';
import { RskEscalationListModule } from './rskEscalationList/rskEscalationList.module';
import { RskEscalationFormViewModule } from './rskEscalationFormView/rskEscalationFormView.module';
import { RskEscalation }  from './rskEscalation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        RskEscalationQueryModule,
        RskEscalationListModule,
        RskEscalationFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        RskEscalation
    ],
})
class RskEscalationModule { }

export { RskEscalationModule };
