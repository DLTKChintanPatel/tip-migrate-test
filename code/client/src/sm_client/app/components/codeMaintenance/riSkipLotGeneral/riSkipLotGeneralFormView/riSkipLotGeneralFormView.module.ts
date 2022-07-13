import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riSkipLotGeneralFormViewState } from './riSkipLotGeneralFormView.state';
import { RiSkipLotGeneralFormView } from './riSkipLotGeneralFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { PartGroupFindFormModule } from '../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    PartGroupFindFormModule,
    UIRouterModule.forChild({
      states: [
        riSkipLotGeneralFormViewState
      ]
    }),
  ],
  declarations: [RiSkipLotGeneralFormView]
})
class RiSkipLotGeneralFormViewModule { }

export { RiSkipLotGeneralFormViewModule };
