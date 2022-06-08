import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { workCenterQueryState } from './workCenterQuery.state';
import { WorkCenterQuery } from './workCenterQuery.component';
import { DxCheckBoxModule } from "devextreme-angular";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    DxCheckBoxModule,
    FormsModule,
    TipAttributeDirectivesModule,
    BrowserModule,
    CommonModule,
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