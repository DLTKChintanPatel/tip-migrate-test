import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ActionQueryState } from './actionQuery.state';
import { ActionQuery } from './actionQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ActionQueryState
      ]
    }),
  ],
  declarations: [ActionQuery]
})
class ActionQueryModule { }

export { ActionQueryModule };