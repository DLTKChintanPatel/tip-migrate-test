import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { workCenterFormViewState } from './workCenterFormView.state';
import { WorkCenterFormView } from './workCenterFormView.component';
import { FormsModule } from "@angular/forms";
 
@NgModule({
  imports: [
    FormsModule,
    UIRouterModule.forChild({
      states: [
        workCenterFormViewState
      ]
    }),
  ],
  declarations: [WorkCenterFormView]
})
class WorkCenterFormViewModule { }
 
export { WorkCenterFormViewModule };