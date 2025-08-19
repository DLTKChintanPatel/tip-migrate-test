


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { MaintainenceComponent } from "./maintainence.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { maintainenceState } from ...;


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        LoginIdFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ MaintainenceComponent ]
})

export class MaintainenceModule {};