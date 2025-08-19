import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { riWarningRecipientState } from ...;
import { RiWarningRecipient } from "./riWarningRecipient.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { DxTextBoxModule } from "devextreme-angular";
 
@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    LoginIdFindFormModule,
    GridModule,
    DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [RiWarningRecipient]
})
class RiWarningRecipientModule { }
 
