import {FormsModule} from '@angular/forms';
import {NgModule} from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import {globalProductParametersDmViewerListState} from './globalProductParametersDmViewerList.state';
import {GlobalProductParametersDmViewerListComponent} from './globalProductParametersDmViewerList.component';
import {CommonModule} from "@angular/common";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipAttachmentBarModule} from "../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule
    ],
    declarations: [GlobalProductParametersDmViewerListComponent]
})
class GlobalProductParametersDmViewerListModule {
}

export {GlobalProductParametersDmViewerListModule};
