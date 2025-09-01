import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// BrowserModule removed - should only be used in app.module.ts
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { DmTypeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dmTypeFindForm/dmTypeFindForm.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        // BrowserModule removed - CommonModule is sufficient for feature modules
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        DxHtmlEditorModule,
        TipAttributeDirectivesModule,
        DmTypeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./sessionVariables').then(m => m., )
  }
]),
        SessionVariables
    ],
})
export class SessionVariablesModule { }