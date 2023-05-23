import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RiAuditTrail } from "./RiAuditTrail.component";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxHtmlEditorModule
],
  declarations: [RiAuditTrail],
  entryComponents: [],
  exports:[RiAuditTrail]
})
export class RiAuditTrailModule { }


