import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { RiMaintenanceClauseCodeComponent } from "./riMaintenanceClauseCode.component";
import { RiMaintenanceClauseCodeState } from "./riMaintenanceClauseCode.state";
//import { CustomerFindFormModule } from "../common/findFormAngular/customerFindForm/customerFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    UIRouterModule.forChild({
      states: [
        RiMaintenanceClauseCodeState
      ]
    }),
    
    GridModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
   
 
  ],
  declarations: [ RiMaintenanceClauseCodeComponent ]
})
class RiMaintenanceClauseCodeModule { }

export { RiMaintenanceClauseCodeModule };
