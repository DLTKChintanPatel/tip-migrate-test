import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { ChVoidComplaintModule } from "./chVoidComplaint/chVoidComplaint.module";

@NgModule({
  imports: [ChVoidComplaintModule
    ],
  
})
class ChGeneralModule { }

export { ChGeneralModule };