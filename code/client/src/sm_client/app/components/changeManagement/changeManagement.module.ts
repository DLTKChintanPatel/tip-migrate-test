import { NgModule } from "@angular/core";
import { BrowserModule } from '@angular/platform-browser';
import { CmEscalationModule } from "./cmAdministration/cmGeneral/cmEscalation/cmEscalation.module";

@NgModule({
  imports: [
    BrowserModule,
    CmEscalationModule,
  ],
  entryComponents: []
})
class ChangeManagementModule { }

export { ChangeManagementModule };
