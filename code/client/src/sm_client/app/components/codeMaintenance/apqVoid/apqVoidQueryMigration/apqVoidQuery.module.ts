import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { apqVoidQueryState } from './apqVoidQuery.state';
import { ApqVoidQuery } from './apqVoidQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common'; 

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        apqVoidQueryState
      ]
    }),
  ],
  declarations: [ApqVoidQuery]
})
class ApqVoidQueryModule { }

export { ApqVoidQueryModule };
