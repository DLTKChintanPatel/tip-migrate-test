import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { programToNotificationRelationFormViewState } from ...;
import { ProgramToNotificationRelationFormViewComponent } from "./programToNotificationRelationFormView.component";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,DxTextBoxModule,
        LoginIdFindFormModule,
    ],
    declarations: [ ProgramToNotificationRelationFormViewComponent],
})

class ProgramToNotificationRelationFormViewModule { }

export { ProgramToNotificationRelationFormViewModule };