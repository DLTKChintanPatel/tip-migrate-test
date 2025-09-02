import { NgModule } from "@angular/core";
import { GenericNotificationTemplateModule } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./fmeNotificationTemplate.component').then(m => m.Component)
  }
]),
        FmeNotificationTemplateComponent
    ],
})
export class FmeNotificationTemplateModuleModule {}