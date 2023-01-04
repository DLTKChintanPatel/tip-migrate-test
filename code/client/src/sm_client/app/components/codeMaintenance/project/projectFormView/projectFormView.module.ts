import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { projectFormViewState } from './projectFormView.state';
import {ProjectFormView } from './projectFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common'; 

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        projectFormViewState
      ]
    }),
  ],
  declarations: [ProjectFormView]
})
class ProjectFormViewModule { }

export { ProjectFormViewModule };