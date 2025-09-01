import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericNotificationTemplateModule } from 'src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module';

@NgModule({
    imports: [
        GenericNotificationTemplateModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./caNotificationTemplate').then(m => m., )
  }
]),
        CaNotificationTemplate  // Import standalone component
    ],
    declarations: [
        // CaNotificationTemplate removed - standalone components cannot be declared
    ],
    exports: [
        ]
})
class CaNotificationTemplateModule { }

export { CaNotificationTemplateModule };