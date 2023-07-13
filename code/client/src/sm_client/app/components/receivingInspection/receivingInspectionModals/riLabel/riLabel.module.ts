import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RiLabel } from "./riLabel.component";
import { RiLabelService } from "./riLabel.service";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipDownloadFileModule
],
  declarations: [RiLabel],
  entryComponents: [],
  exports:[RiLabel],
  providers: [RiLabelService],
})
export class RiLabelModule { }


