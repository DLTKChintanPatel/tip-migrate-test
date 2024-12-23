import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { ChVoidComplaintModule } from "./chVoidComplaint/chVoidComplaint.module";

@NgModule({
  imports: [
    BrowserModule,
    ChVoidComplaintModule,
  ],
  
})
class ChGeneralModule { }

export { ChGeneralModule };