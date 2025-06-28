import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { riWarningRecipientState } from "./riWarningRecipient.state";
import { RiWarningRecipient } from "./riWarningRecipient.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
 
@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    LoginIdFindFormModule,
    GridModule,
    DxTextBoxModule,
    UIRouterModule.forChild({
      states: [
        riWarningRecipientState
      ]
    }),
  ],
  declarations: [RiWarningRecipient]
})
class RiWarningRecipientModule { }
 
export { RiWarningRecipientModule };