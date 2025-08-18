import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { amProcessToCommonCritState } from ...;
import {amProcessToCommonCritComponent} from './amProcessToCommonCrit.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import {CommonCriteriaFindFormModule} from "../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {DxTextBoxModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CommonCriteriaFindFormModule,
        GridModule,
        DxTextBoxModule,
    ],
  declarations: [amProcessToCommonCritComponent]
})
class AmProcessToCommonCritModule { }

export { AmProcessToCommonCritModule };
