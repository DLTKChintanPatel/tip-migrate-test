import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { ChVoidComplaintModule } from "./chVoidComplaint/chVoidComplaint.module";

@NgModule({
  imports: [
    BrowserModule,
    ChVoidComplaintModule,
  ],
  entryComponents: []
})
class ChGeneralModule { }

export { ChGeneralModule };