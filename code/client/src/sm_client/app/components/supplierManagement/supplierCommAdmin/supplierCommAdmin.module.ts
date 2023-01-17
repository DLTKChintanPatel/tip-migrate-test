import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {LetterListModule} from './letterList/letterList.module';
import {HeaderModule} from './header/header.module';
import {SupplierCommAdmin} from './supplierCommAdmin.component';
import {supplierCommAdminState} from './supplierCommAdmin.state';
import {IntroductionModule} from "./introduction/introduction.module";
import {ClosingModule} from "./closing/closing.module";
import {ChartModule} from "./chart/chart.module";
import {BodytextModule} from "./bodytext/bodytext.module";
import {GenericCodeMaintenanceTabsModule} from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import {FormsModule} from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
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
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [SupplierCommAdmin],
    entryComponents: []
})
class SupplierCommAdminModule {
}

export {SupplierCommAdminModule};
