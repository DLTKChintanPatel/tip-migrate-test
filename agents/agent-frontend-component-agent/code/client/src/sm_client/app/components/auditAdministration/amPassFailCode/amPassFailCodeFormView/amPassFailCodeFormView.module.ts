import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'; 
import { UIRouterModule } from "@uirouter/angular";
import { amPassFailCodeFormViewState } from './amPassFailCodeFormView.state';
import { AmPassFailCodeFormView } from './amPassFailCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module'; 

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        amPassFailCodeFormViewState
      ]
    }),
  ],
  declarations: [AmPassFailCodeFormView]
})
class AmPassFailCodeFormViewModule { }

export { AmPassFailCodeFormViewModule };
