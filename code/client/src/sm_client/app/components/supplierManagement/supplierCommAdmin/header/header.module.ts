import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { headerState } from './header.state';
import { Header } from './header.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule} from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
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
class HeaderModule { }

export { HeaderModule };
