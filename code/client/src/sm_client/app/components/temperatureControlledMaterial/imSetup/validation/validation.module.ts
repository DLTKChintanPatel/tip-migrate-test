import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {validationState} from './validation.state';
import {Validation} from './validation.component';
import {TipAttributeDirectivesModule} from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule, DxTextBoxModule} from "devextreme-angular";
import {
    NotificationTemplateFindFormModule
} from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import {LocationFindFormModule} from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                validationState
            ]
        }),
        DxHtmlEditorModule,
        NotificationTemplateFindFormModule,
        LocationFindFormModule,
        GridModule,
        DxTextBoxModule,
    ],
    declarations: [Validation]
})
class ValidationModule {
}

export {ValidationModule};
