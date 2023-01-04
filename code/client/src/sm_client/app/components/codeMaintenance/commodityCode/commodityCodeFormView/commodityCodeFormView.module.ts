import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { commodityCodeFormViewState } from './commodityCodeFormView.state';
import { CommodityCodeFormView } from './commodityCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        commodityCodeFormViewState
      ]
    }),
  ],
  declarations: [CommodityCodeFormView]
})
class CommodityCodeFormViewModule { }

export { CommodityCodeFormViewModule };
