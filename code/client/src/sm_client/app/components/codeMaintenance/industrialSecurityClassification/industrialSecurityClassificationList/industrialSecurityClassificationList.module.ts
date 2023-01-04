import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { industrialSecurityClassificationListState } from './industrialSecurityClassificationList.state';
import { IndustrialSecurityClassificationList } from './industrialSecurityClassificationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        industrialSecurityClassificationListState
      ]
    }),
  ],
  declarations: [IndustrialSecurityClassificationList]
})
class IndustrialSecurityClassificationListModule { }

export { IndustrialSecurityClassificationListModule };
