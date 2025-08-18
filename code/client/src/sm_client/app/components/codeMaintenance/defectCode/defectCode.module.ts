import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { DefectCodeQueryModule } from './defectCodeQuery/defectCodeQuery.module';
import { DefectCodeListModule } from './defectCodeList/defectCodeList.module';
import { DefectCodeFormViewModule } from './defectCodeFormView/defectCodeFormView.module';
import { DefectCode }  from './defectCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { defectCodeState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    DefectCodeQueryModule,
    DefectCodeListModule,
    DefectCodeFormViewModule
  ],
  declarations: [ DefectCode ],
  
})
class DefectCodeModule { }

export { DefectCodeModule };
