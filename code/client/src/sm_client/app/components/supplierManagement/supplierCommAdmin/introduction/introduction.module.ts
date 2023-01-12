import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {introductionState} from './introduction.state';
import {Introduction} from './introduction.component';
import {TipAttributeDirectivesModule} from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                introductionState
            ]
        }),
        DxHtmlEditorModule,
    ],
    declarations: [Introduction]
})
class IntroductionModule {
}

export {IntroductionModule};
