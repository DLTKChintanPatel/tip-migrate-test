import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { LetterListModule } from './letterList/letterList.module';
import { HeaderModule } from './header/header.module';
import { SupplierCommAdmin }  from './supplierCommAdmin.component';
import { supplierCommAdminState } from './supplierCommAdmin.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import {IntroductionModule} from "./introduction/introduction.module";
import {ClosingModule} from "./closing/closing.module";
import {ChartModule} from "./chart/chart.module";
import {BodytextModule} from "./bodytext/bodytext.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        supplierCommAdminState
      ]
    }),
    LetterListModule,
    HeaderModule,
    IntroductionModule,
    ClosingModule,
    ChartModule,
    BodytextModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SupplierCommAdmin ],
  entryComponents: []
})
class SupplierCommAdminModule { }

export { SupplierCommAdminModule };
