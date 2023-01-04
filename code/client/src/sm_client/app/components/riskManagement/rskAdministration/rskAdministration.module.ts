import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { RskEscalationModule } from './rskGeneral/rskEscalation/rskEscalation.module';


@NgModule({
  imports: [
    BrowserModule,
    RskEscalationModule,
  ],
  entryComponents: []
})
class RskAdministrationModule { }

export { RskAdministrationModule };