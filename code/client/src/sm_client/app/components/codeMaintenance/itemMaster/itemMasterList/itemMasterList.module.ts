import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {UIRouterModule} from "@uirouter/angular";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {ItemMasterListState} from "./itemMasterList.state";
import {ItemMasterList} from "./itemMasterList.component";
import {
    CountryCodeFindFormModule
} from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";
import {PartNumberFindFormModule} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {TipPivotGridModule} from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import {RouteCodeFindFormModule} from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import {PartFamilyFindFormModule} from "../../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.module";
import {PartGroupFindFormModule} from "../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                ItemMasterListState
            ]
        }),
        CountryCodeFindFormModule,
        PartNumberFindFormModule,
        TipPivotGridModule,
        RouteCodeFindFormModule,
        PartFamilyFindFormModule,
        PartGroupFindFormModule,
        TipAttributeDirectivesModule,
        CommonModule,
    ],
    declarations: [ItemMasterList]
})
class ItemMasterListModule {
}

export {ItemMasterListModule};
