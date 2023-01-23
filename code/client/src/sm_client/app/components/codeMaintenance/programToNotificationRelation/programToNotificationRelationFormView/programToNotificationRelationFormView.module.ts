import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { programToNotificationRelationFormViewState } from "./programToNotificationRelationFormView.state";
import { ProgramToNotificationRelationFormViewComponent } from "./programToNotificationRelationFormView.component";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
          states: [
            programToNotificationRelationFormViewState
          ]
        }),
        GridModule,
        DxTextBoxModule,
        LoginIdFindFormModule,
    ],
    declarations: [ ProgramToNotificationRelationFormViewComponent],
})

class ProgramToNotificationRelationFormViewModule { }

export { ProgramToNotificationRelationFormViewModule };