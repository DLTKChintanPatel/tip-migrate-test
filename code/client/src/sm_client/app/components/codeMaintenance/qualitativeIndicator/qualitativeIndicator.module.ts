import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { QualitativeIndicatorQueryModule } from './qualitativeIndicatorQuery/qualitativeIndicatorQuery.module';
import { QualitativeIndicatorListModule } from './qualitativeIndicatorList/qualitativeIndicatorList.module';
import { QualitativeIndicatorFormViewModule } from './qualitativeIndicatorFormView/qualitativeIndicatorFormView.module';
import { QualitativeIndicator }  from './qualitativeIndicator.component';
import { qualitativeIndicatorState } from './qualitativeIndicator.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        qualitativeIndicatorState
      ]
    }),
    QualitativeIndicatorQueryModule,
    QualitativeIndicatorListModule,
    QualitativeIndicatorFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ QualitativeIndicator ],
  entryComponents: []
})
class QualitativeIndicatorModule { }

export { QualitativeIndicatorModule };
