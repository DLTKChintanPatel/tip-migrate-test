import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CmTypeModuleIntegrationComponent } from "./cmTypeModuleIntegration.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        CmTypeModuleIntegrationComponent
    ],
})
class CmTypeModuleIntegrationModule { }

export { CmTypeModuleIntegrationModule };
