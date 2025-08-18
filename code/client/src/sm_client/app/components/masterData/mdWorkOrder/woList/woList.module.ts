import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { WOListComponent } from "./woList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { woListState } from ...;

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GridModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
    declarations: [
        WOListComponent
    ],
    
})
class WOListModule {};

export { WOListModule };