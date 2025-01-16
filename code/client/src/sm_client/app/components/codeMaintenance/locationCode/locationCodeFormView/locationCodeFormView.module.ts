import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { locationCodeFormViewState } from './locationCodeFormView.state';
import { LocationCodeFormView } from './locationCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    LoginIdFindFormModule,
    CommonModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        locationCodeFormViewState
      ]
    }),
  ],
  declarations: [LocationCodeFormView]
})
class LocationCodeFormViewModule { }

export { LocationCodeFormViewModule };
