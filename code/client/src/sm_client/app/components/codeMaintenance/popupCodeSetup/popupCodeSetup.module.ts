import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { popupCodeSetupState } from './popupCodeSetup.state';
import { PopupCodeSetup } from "./popupCodeSetup.component";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipTreeListModule } from "../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { LoginIdFindFormModule } from '../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { DxTextBoxModule } from "devextreme-angular";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipTreeListModule,
        DxTextBoxModule,
        LoginIdFindFormModule,
        UIRouterModule.forChild({
            states: [
                popupCodeSetupState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ PopupCodeSetup ]
})

export class PopupCodeSetupModule {};