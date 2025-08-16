import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";


import { RskEscalationModule } from './rskGeneral/rskEscalation/rskEscalation.module';


@NgModule({
  imports: [RskEscalationModule
    ],
  
})
class RskAdministrationModule { }

export { RskAdministrationModule };