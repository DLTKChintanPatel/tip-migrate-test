import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {bodytextState} from './bodytext.state';
import {TipAttributeDirectivesModule} from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {Bodytext} from "./bodytext.component";
import {DxHtmlEditorModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                bodytextState
            ]
        }),
        DxHtmlEditorModule,
    ],
    declarations: [Bodytext]
})
class BodytextModule {
}

export {BodytextModule};
