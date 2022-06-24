import { FormsModule } from '@angular/forms';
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
