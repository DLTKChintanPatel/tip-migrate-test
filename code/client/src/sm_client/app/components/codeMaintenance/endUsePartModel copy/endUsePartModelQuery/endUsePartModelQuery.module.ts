import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { EndUsePartModelQueryState } from './endUsePartModelQuery.state';
import { EndUsePartModelQuery } from './endUsePartModelQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        EndUsePartModelQueryState
      ]
    }),
  ],
  declarations: [EndUsePartModelQuery]
})
class EndUsePartModelQueryModule { }

export { EndUsePartModelQueryModule };