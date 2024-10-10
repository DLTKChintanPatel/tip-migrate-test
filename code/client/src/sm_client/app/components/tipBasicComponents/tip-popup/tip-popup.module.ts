import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TipPopupComponent } from "./tip-popup.component";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipPopupUiElementsModule } from "../tip-popup-ui-elements/tip-popup-ui-elements.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { GridModule } from "../grid/grid.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";



@NgModule({
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FactoryFindFormModule,
        FormsModule,
        GridModule,
        LocationFindFormModule,
        LoginIdFindFormModule,
        TipAttributeDirectivesModule,
        TipInfoDrilldownModule,
        TipPopupUiElementsModule,
        WorkCenterFindFormModule,
    ],
    declarations: [ TipPopupComponent ],
    exports: [
        TipPopupComponent
    ]
})

export class TipPopupModule {};