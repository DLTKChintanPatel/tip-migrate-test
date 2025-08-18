import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// // MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
// import { MassUpdateRouteState } from "./massUpdateRoute.state"
import { MassUpdateRouteController } from "./massUpdateRoute.component";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GridModule,
        TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModuleclass MassUpdateRouteModule {};

export { MassUpdateRouteModule };