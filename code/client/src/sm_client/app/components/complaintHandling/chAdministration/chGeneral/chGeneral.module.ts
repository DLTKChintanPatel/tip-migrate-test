import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ChVoidComplaintModule } from './chVoidComplaint/chVoidComplaint.module';

@NgModule({
  imports: [
    CommonModule,
    ChVoidComplaintModule],
  
})
class ChGeneralModule { }

export { ChGeneralModule };