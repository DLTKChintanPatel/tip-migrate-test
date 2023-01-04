import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { AmCommonCriteriaQueryModule } from './amCommonCriteriaQuery/amCommonCriteriaQuery.module';
import { AmCommonCriteriaListModule } from './amCommonCriteriaList/amCommonCriteriaList.module';
import { AmCommonCriteriaFormViewModule } from './amCommonCriteriaFormView/amCommonCriteriaFormView.module';
import { AmCommonCriteria }  from './amCommonCriteria.component';
import { amCommonCriteriaState } from './amCommonCriteria.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        amCommonCriteriaState
      ]
    }),
    AmCommonCriteriaQueryModule,
    AmCommonCriteriaListModule,
    AmCommonCriteriaFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AmCommonCriteria ],
  entryComponents: []
})
class AmCommonCriteriaModule { }

export { AmCommonCriteriaModule };
