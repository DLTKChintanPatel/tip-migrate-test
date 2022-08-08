import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { ChPersonOrApprovalGroupModule } from "./chPersonOrApprovalGroup/chPersonOrApprovalGroup.module";


@NgModule({
  imports: [
    BrowserModule,
    ChPersonOrApprovalGroupModule
  ],
  entryComponents: []
})
class ComplaintHandlingModule { }

export { ComplaintHandlingModule };