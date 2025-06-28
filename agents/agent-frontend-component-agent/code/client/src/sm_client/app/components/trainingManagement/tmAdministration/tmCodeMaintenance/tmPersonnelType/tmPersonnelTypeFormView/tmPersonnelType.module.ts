import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { TmPersonnelTypeFormViewState } from './tmPersonnelTypeFormView.state';
import { TmPersonnelTypeFormView } from './tmPersonnelTypeFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        TmPersonnelTypeFormViewState
      ]
    }),
  ],
  declarations: [TmPersonnelTypeFormView]
})
class TmPersonnelTypeFormViewModule { }

export { TmPersonnelTypeFormViewModule };