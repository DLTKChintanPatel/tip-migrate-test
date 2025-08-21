import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { ExportLicenseListComponent } from "./exportLicenseList.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    declarations: [
        ExportLicenseListComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],})
class ExportLicenseListModule {};

export { ExportLicenseListModule };