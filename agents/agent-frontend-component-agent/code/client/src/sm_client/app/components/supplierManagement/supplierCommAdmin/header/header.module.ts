import {FormsModule} from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {headerState} from './header.state';
import {Header} from './header.component';
import {TipAttributeDirectivesModule} from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule} from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                headerState
            ]
        }),
        DxHtmlEditorModule,
    ],
    declarations: [Header]
})
class HeaderModule {
}

export {HeaderModule};
