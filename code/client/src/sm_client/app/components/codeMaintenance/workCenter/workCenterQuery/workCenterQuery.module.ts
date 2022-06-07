import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { workCenterQueryState } from './workCenterQuery.state';
import { WorkCenterQuery } from './workCenterQuery.component';
import { DxCheckBoxModule } from "devextreme-angular";
import { FormsModule } from "@angular/forms";
 
@NgModule({
  imports: [
    DxCheckBoxModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        workCenterQueryState
      ]
    }),
  ],
  declarations: [WorkCenterQuery]
})
class WorkCenterQueryModule { }
 
export { WorkCenterQueryModule };