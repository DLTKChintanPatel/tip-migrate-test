import {FormsModule} from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {CommonModule} from "@angular/common";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipAttachmentBarModule} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./globalProductParametersDmViewerList.component').then(m => m., )
  }
]),
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        GlobalProductParametersDmViewerListComponent
    ],
})
class GlobalProductParametersDmViewerListModule {
}

export {GlobalProductParametersDmViewerListModule};
