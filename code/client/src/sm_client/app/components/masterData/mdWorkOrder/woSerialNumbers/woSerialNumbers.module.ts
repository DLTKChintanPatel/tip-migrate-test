import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { WOSerialNumbersComponent } from "./woSerialNumbers.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
    declarations: [
        WOSerialNumbersComponent
    ],})
class WOSerialNumbersModule {};

export { WOSerialNumbersModule };