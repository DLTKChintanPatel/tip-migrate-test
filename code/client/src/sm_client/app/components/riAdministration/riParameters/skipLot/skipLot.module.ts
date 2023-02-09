import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { skipLotState } from './skipLot.state';
import { SkipLot } from './skipLot.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from '../../../tipBasicComponents/tip-date-field/tip-date-field.module';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    TipDateFieldModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        skipLotState
      ]
    }),
  ],
  declarations: [SkipLot]
})
class SkipLotModule { }

export { SkipLotModule };
