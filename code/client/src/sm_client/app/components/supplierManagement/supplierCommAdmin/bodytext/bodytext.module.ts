import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {bodytextState} from './bodytext.state';
import {TipAttributeDirectivesModule} from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {Bodytext} from "./bodytext.component";
import {DxHtmlEditorModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        DxHtmlEditorModule,],
    declarations: [Bodytext]
})
class BodytextModule {
}

export {BodytextModule};
