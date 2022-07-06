import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { intervalTypeFormViewState } from './intervalTypeFormView.state';
import { IntervalTypeFormView } from './intervalTypeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        intervalTypeFormViewState
      ]
    }),
  ],
  declarations: [IntervalTypeFormView]
})
class IntervalTypeFormViewModule { }

export { IntervalTypeFormViewModule };
