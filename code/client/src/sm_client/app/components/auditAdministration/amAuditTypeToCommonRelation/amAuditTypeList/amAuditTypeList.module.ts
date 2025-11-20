import { NgModule  } from "@angular/core";
import { AmAuditTypeList } from './amAuditTypeList.component';
import { GenericCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module';

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        AmAuditTypeList],
})
class AmAuditTypeListModule { }

export { AmAuditTypeListModule };
