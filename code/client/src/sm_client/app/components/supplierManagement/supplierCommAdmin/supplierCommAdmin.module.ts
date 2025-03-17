import {CommonModule} from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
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
		TipTrimSpaceModule,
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
    
})
class SupplierCommAdminModule {
}

export {SupplierCommAdminModule};
