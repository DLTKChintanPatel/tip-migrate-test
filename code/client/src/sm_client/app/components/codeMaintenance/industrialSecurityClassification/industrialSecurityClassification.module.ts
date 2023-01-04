import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { IndustrialSecurityClassificationQueryModule } from './industrialSecurityClassificationQuery/industrialSecurityClassificationQuery.module';
import { IndustrialSecurityClassificationListModule } from './industrialSecurityClassificationList/industrialSecurityClassificationList.module';
import { IndustrialSecurityClassificationFormViewModule } from './industrialSecurityClassificationFormView/industrialSecurityClassificationFormView.module';
import { IndustrialSecurityClassification }  from './industrialSecurityClassification.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { industrialSecurityClassificationState } from "./industrialSecurityClassification.state";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        industrialSecurityClassificationState
      ]
    }),
    IndustrialSecurityClassificationQueryModule,
    IndustrialSecurityClassificationListModule,
    IndustrialSecurityClassificationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ IndustrialSecurityClassification ],
  entryComponents: []
})
class IndustrialSecurityClassificationModule { }

export { IndustrialSecurityClassificationModule };
