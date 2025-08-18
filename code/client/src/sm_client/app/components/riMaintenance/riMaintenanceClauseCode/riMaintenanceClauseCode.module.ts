import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { RiMaintenanceClauseCodeComponent } from "./riMaintenanceClauseCode.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { RiMaintenanceClauseCodeState } from ...;
//import { CustomerFindFormModule } from "../common/findFormAngular/customerFindForm/customerFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,DxHtmlEditorModule,
    TipAttachmentBarModule,
   
 
  ],
  declarations: [ RiMaintenanceClauseCodeComponent ]
})
class RiMaintenanceClauseCodeModule { }

export { RiMaintenanceClauseCodeModule };
