import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {amProcessToCommonCritComponent} from './amProcessToCommonCrit.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import {CommonCriteriaFindFormModule} from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {DxTextBoxModule} from "devextreme-angular";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately,
        CommonCriteriaFindFormModule,
        GridModule,
        DxTextBoxModule,
        amProcessToCommonCritComponent
    ],
})
class AmProcessToCommonCritModule { }

export { AmProcessToCommonCritModule };
