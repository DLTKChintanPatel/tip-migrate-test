import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ProgramToNotificationRelationFormViewComponent } from "./programToNotificationRelationFormView.component";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule, DxTextBoxModule,
        LoginIdFindFormModule,
        ProgramToNotificationRelationFormViewComponent
    ],
})

class ProgramToNotificationRelationFormViewModule { }

export { ProgramToNotificationRelationFormViewModule };