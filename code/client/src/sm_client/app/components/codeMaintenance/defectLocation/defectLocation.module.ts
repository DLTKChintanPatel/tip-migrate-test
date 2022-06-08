import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { DefectLocationQueryModule } from './defectLocationQuery/defectLocationQuery.module';
import { DefectLocationListModule } from './defectLocationList/defectLocationList.module';
import { DefectLocationFormViewModule } from './defectLocationFormView/defectLocationFormView.module';
import { DefectLocation }  from './defectLocation.component';
import { defectLocationState } from './defectLocation.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        defectLocationState
      ]
    }),
    DefectLocationQueryModule,
    DefectLocationListModule,
    DefectLocationFormViewModule
  ],
  declarations: [ DefectLocation ],
  entryComponents: []
})
class DefectLocationModule { }

export { DefectLocationModule };
