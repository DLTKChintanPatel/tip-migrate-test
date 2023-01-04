import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { qualitativeIndicatorListState } from './qualitativeIndicatorList.state';
import { QualitativeIndicatorList } from './qualitativeIndicatorList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        qualitativeIndicatorListState
      ]
    }),
  ],
  declarations: [QualitativeIndicatorList]
})
class QualitativeIndicatorListModule { }

export { QualitativeIndicatorListModule };
