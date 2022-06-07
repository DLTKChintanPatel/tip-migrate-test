import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { workCenterFormViewState } from './workCenterFormView.state';
import { WorkCenterFormView } from './workCenterFormView.component';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
 
@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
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