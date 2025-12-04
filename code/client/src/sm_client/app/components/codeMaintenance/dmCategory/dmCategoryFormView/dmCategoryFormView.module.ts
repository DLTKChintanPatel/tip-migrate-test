import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DmCategoryFormView } from "./dmCategoryFormView.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        GridModule,
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        DxTextBoxModule,
        ReassigneeFindFormModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DmCategoryFormView
    ],
})
class DmCategoryFormViewModule { }

export { DmCategoryFormViewModule };
